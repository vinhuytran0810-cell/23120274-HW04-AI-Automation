const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { randomUUID, createHash } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const data = require('../test-data/fr10-orders.json');

const sorted = (rows) => [...rows].sort((a, b) => a.id - b.id);
const fingerprints = (rows) => sorted(rows).map((row) => ({
  id: row.id, digest: createHash('sha256').update(JSON.stringify(row)).digest('hex'),
}));

async function api(method, route, { token, body } = {}) {
  const response = await fetch(new URL(route, data.runtime.apiBaseURL), {
    method, headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`FR10 prerequisite/oracle ${method} ${route}: HTTP ${response.status}`);
  return response.json();
}

async function createOrderSandbox(label) {
  assert.equal(data.runtime.cleanupApproved, true, 'Scoped SQLite cleanup requires actual human authorization');
  assert.equal(data.runtime.cleanupMode, 'owned-sqlite-transaction');
  const sqlitePath = path.resolve(__dirname, '..', data.runtime.sqlitePath);
  assert(fs.existsSync(sqlitePath), 'Existing SUT SQLite file required; do not create a replacement database');
  const credentials = require('../test-data/fr04-profile.json').setup.cleanupAdmin;
  const admin = await api('POST', '/api/login', { body: {
    email: process.env.ESHOP_ADMIN_EMAIL || credentials.email,
    password: process.env.ESHOP_ADMIN_PASSWORD || credentials.password,
  } });
  assert.equal(admin.user.role, 'admin');
  const namespace = randomUUID();
  const marker = `${data.setup.markerPrefix}${namespace.slice(0, 8)}:${label}:`;
  const emailPrefix = `${data.setup.markerPrefix.toLowerCase()}${namespace}-`;
  const preparedEmails = new Set();
  const users = new Map();
  const orders = new Map();
  const listOrders = () => api('GET', '/api/admin/orders', { token: admin.token });
  const baseline = fingerprints(await listOrders());
  let serial = 0;
  const discover = async () => {
    const currentUsers = await api('GET', '/api/admin/users', { token: admin.token });
    for (const user of currentUsers) {
      if (preparedEmails.has(user.email)) users.set(user.id, { id: user.id, email: user.email });
    }
    const currentOrders = await listOrders();
    for (const order of currentOrders) {
      if (users.has(order.user_id) && order.shipping_address?.startsWith(marker)) {
        orders.set(order.id, { id: order.id, userId: order.user_id, address: order.shipping_address });
      }
    }
    return currentOrders;
  };
  const createUser = async () => {
    const email = `${emailPrefix}${++serial}@${data.setup.emailDomain}`;
    const password = `${randomUUID()}Aa1!`;
    preparedEmails.add(email);
    const registered = await api('POST', '/api/register', { body: { email, password, name: `${data.setup.userName} ${label}` } });
    assert(Number.isInteger(registered.id));
    users.set(registered.id, { id: registered.id, email });
    const account = await api('POST', '/api/login', { body: { email, password } });
    assert.equal(account.user.role, 'user');
    assert.equal(account.user.id, registered.id);
    const local = new DatabaseSync(sqlitePath, { readOnly: true });
    try {
      const stored = local.prepare('SELECT email FROM users WHERE id = ?').get(registered.id);
      assert.equal(stored?.email, email, 'Local cleanup DB must contain the exact API-created synthetic user');
    } finally { local.close(); }
    return { id: registered.id, token: account.token };
  };
  const createOrder = async (owner, initialStatus) => {
    assert(users.has(owner.id), 'Only synthetic owned users may receive setup orders');
    assert(Object.hasOwn(data.setup.initialPaths, initialStatus));
    const address = `${marker}${++serial}`;
    const checkout = await api('POST', '/api/checkout', { token: owner.token, body: {
      ...data.setup.checkout, shipping_address: address,
    } });
    assert(Number.isInteger(checkout.orderId));
    const registered = { id: checkout.orderId, userId: owner.id, address };
    orders.set(registered.id, registered);
    for (const status of data.setup.initialPaths[initialStatus]) {
      await api('PUT', `/api/admin/orders/${registered.id}/status`, { token: admin.token, body: { status } });
    }
    const order = await api('GET', `/api/orders/${registered.id}`, { token: admin.token });
    assert.equal(order.user_id, owner.id);
    assert.equal(order.shipping_address, address);
    assert.equal(order.status, initialStatus);
    const local = new DatabaseSync(sqlitePath, { readOnly: true });
    try {
      const stored = local.prepare('SELECT * FROM orders WHERE id = ?').get(order.id);
      assert.deepEqual({ ...stored }, order, 'API order must match the local cleanup database before UI mutation');
    } finally { local.close(); }
    return order;
  };
  const read = async (order) => {
    assert(orders.has(order.id), 'Oracle only reads a registered synthetic order');
    return api('GET', `/api/orders/${order.id}`, { token: admin.token });
  };
  const cleanup = async () => {
    await discover();
    const database = new DatabaseSync(sqlitePath);
    let transaction = false;
    try {
      database.exec('PRAGMA busy_timeout=5000');
      database.exec('BEGIN IMMEDIATE'); transaction = true;
      // Validate the entire registry before deleting any row. Unknown ownership aborts all cleanup.
      for (const user of users.values()) {
        assert(user.email.startsWith(emailPrefix) && preparedEmails.has(user.email));
        const actual = database.prepare('SELECT id, email, role FROM users WHERE id = ?').get(user.id);
        assert(actual && actual.email === user.email && actual.role === 'user', 'Synthetic user ownership mismatch');
        for (const order of database.prepare('SELECT id, user_id, shipping_address FROM orders WHERE user_id = ?').all(user.id)) {
          assert(orders.has(order.id), 'Unexpected order on synthetic account: preserve data and stop');
          const owned = orders.get(order.id);
          assert(order.user_id === owned.userId && order.shipping_address === owned.address && owned.address.startsWith(marker));
        }
      }
      for (const order of orders.values()) {
        const actual = database.prepare('SELECT user_id, shipping_address FROM orders WHERE id = ?').get(order.id);
        assert(actual && users.has(order.userId) && actual.user_id === order.userId && actual.shipping_address === order.address && order.address.startsWith(marker), 'Synthetic order ownership mismatch');
      }
      for (const order of orders.values()) {
        const result = database.prepare('DELETE FROM orders WHERE id = ? AND user_id = ? AND shipping_address = ?').run(order.id, order.userId, order.address);
        assert.equal(result.changes, 1);
      }
      for (const user of users.values()) {
        assert.equal(database.prepare('SELECT COUNT(*) AS n FROM orders WHERE user_id = ?').get(user.id).n, 0);
        assert.equal(database.prepare('DELETE FROM users WHERE id = ? AND email = ? AND role = ?').run(user.id, user.email, 'user').changes, 1);
      }
      database.exec('COMMIT'); transaction = false;
    } catch (error) {
      if (transaction) database.exec('ROLLBACK');
      throw error;
    } finally { database.close(); }
    const remaining = await listOrders();
    assert(!remaining.some((order) => orders.has(order.id)), 'Owned orders remain after cleanup');
    assert.deepEqual(fingerprints(remaining), baseline, 'Non-test orders changed; never repair them silently');
    const remainingUsers = await api('GET', '/api/admin/users', { token: admin.token });
    assert(!remainingUsers.some((user) => users.has(user.id)), 'Owned users remain after cleanup');
    return { success: true, orderIds: [...orders.keys()], userIds: [...users.keys()], remainingOwnedOrders: 0, baselinePreserved: true };
  };
  return {
    adminToken: admin.token, createUser, createOrder, read, cleanup,
    otherFingerprints: async (id) => fingerprints((await listOrders()).filter((order) => order.id !== id)),
  };
}

module.exports = { createOrderSandbox };
