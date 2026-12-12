const { test: base, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const data = require('../test-data/fr04-profile.json');
const { ProfilePage } = require('../pages/ProfilePage');

// Native fetch keeps setup/admin tokens out of Playwright browser/API traces.
async function api(method, route, { token, body } = {}) {
  const response = await fetch(new URL(route, data.setup.apiBaseURL), {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`FR04 setup/oracle ${method} ${route}: HTTP ${response.status}`);
  return response.json();
}

function safeProfile(user) {
  return {
    id: user.id, email: user.email, name: user.name,
    phone: user.phone, shipping_address: user.shipping_address, role: user.role,
  };
}

const test = base.extend({
  accountFactory: async ({}, use) => {
    // Runtime resource registry, not a hardcoded test dataset.
    const createdIds = [];
    const create = async (profile = data.setup.profile) => {
      const email = `${data.setup.emailPrefix}${randomUUID()}@${data.setup.emailDomain}`;
      const password = data.setup.password;
      const registered = await api('POST', '/api/register', {
        body: { name: profile.name, email, password },
      });
      expect(registered.id, 'Setup must return the newly created account ID').toEqual(expect.any(Number));
      createdIds.push(registered.id);
      const login = await api('POST', '/api/login', { body: { email, password } });
      const token = login.token;
      expect(typeof token, 'Setup login must return a token').toBe('string');
      expect(token.length, 'Setup token must not be empty').toBeGreaterThan(0);
      const readProfile = async () => safeProfile(await api('GET', '/api/users/me', { token }));
      await api('PUT', '/api/users/me', { token, body: profile });
      const baseline = await readProfile();
      expect(baseline).toMatchObject({ ...profile, email, id: registered.id, role: data.setup.expectedRole });
      return { id: registered.id, email, password, baseline, readProfile };
    };
    try {
      await use(create);
    } finally {
      if (createdIds.length) {
        const credentials = {
          email: process.env.ESHOP_ADMIN_EMAIL || data.setup.cleanupAdmin.email,
          password: process.env.ESHOP_ADMIN_PASSWORD || data.setup.cleanupAdmin.password,
        };
        const admin = await api('POST', '/api/login', { body: credentials });
        expect(admin.user.role, 'Cleanup requires an actual admin account').toBe('admin');
        const cleanupErrors = [];
        for (const id of createdIds.reverse()) {
          try {
            await api('DELETE', `/api/admin/users/${id}`, { token: admin.token });
          } catch (error) {
            cleanupErrors.push(error);
          }
        }
        const remaining = await api('GET', '/api/admin/users', { token: admin.token });
        const remainingIds = remaining.filter((user) => createdIds.includes(user.id)).map((user) => user.id);
        if (remainingIds.length) cleanupErrors.push(new Error(`FR04 cleanup left temporary account IDs: ${remainingIds.join(', ')}`));
        if (cleanupErrors.length) throw new AggregateError(cleanupErrors, 'FR04 temporary account cleanup failed');
      }
    }
  },

  profileSession: async ({ page, accountFactory }, use) => {
    const account = await accountFactory();
    const profile = new ProfilePage(page);
    await profile.signIn(account);
    await profile.open();
    await profile.expectValues(data.setup.profile, account.email);
    await use({ account, profile });
  },
});

module.exports = { test, expect };
