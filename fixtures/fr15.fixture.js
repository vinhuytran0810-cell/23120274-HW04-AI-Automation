const { test: base, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const data = require('../test-data/fr15-products.json');
const { AdminProductsPage } = require('../pages/AdminProductsPage');

// Native fetch and trace-off sessions keep login responses/tokens out of reports.
async function api(method, route, { body, token } = {}) {
  const response = await fetch(new URL(route, data.setup.apiBaseURL), {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`FR15 setup/oracle ${method} ${route}: HTTP ${response.status}`);
  return response.json();
}

function productFields(product) {
  return {
    name: product.name, price: Number(product.price), description: product.description,
    imageUrl: product.imageUrl, category_id: Number(product.category_id),
  };
}

function sorted(products) {
  return [...products].sort((a, b) => a.id - b.id);
}

const test = base.extend({
  productStore: async ({}, use) => {
    const login = await api('POST', '/api/login', { body: {
      email: process.env.ESHOP_ADMIN_EMAIL || data.setup.adminEmail,
      // Reuse the existing public demo default; do not duplicate credentials in new artifacts.
      password: process.env.ESHOP_ADMIN_PASSWORD || require('../test-data/fr04-profile.json').setup.cleanupAdmin.password,
    } });
    if (login.user?.role !== 'admin' || !login.token) throw new Error('FR15 requires an authenticated admin');
    const token = login.token;
    const marker = `${data.setup.markerPrefix}${randomUUID()}`;
    const owned = new Set();
    const list = () => api('GET', '/api/products');
    const categories = await api('GET', '/api/categories');
    const categoryId = (alias) => {
      const matches = categories.filter((c) => c.name === data.setup.categoryNames[alias]);
      if (matches.length !== 1) throw new Error(`FR15 prerequisite category ${alias} is unavailable or ambiguous`);
      return matches[0].id;
    };
    // Fail before business actions if either independently selected category is missing.
    categoryId('primary');
    categoryId('alternate');
    const materialize = (template = {}, tag = randomUUID()) => {
      const key = `${marker}-${tag}`;
      const value = { ...data.setup.product, ...template };
      for (const field of Object.keys(value)) {
        if (typeof value[field] === 'string') value[field] = value[field].replaceAll('$KEY', key);
      }
      value.category_id = categoryId(value.category);
      delete value.category;
      return value;
    };
    const baseline = sorted(await list());
    const discover = async () => {
      const current = await list();
      for (const product of current) {
        if (typeof product.description === 'string' && product.description.includes(marker)) owned.add(product.id);
      }
      return current;
    };
    const create = async (template) => {
      const product = materialize(template);
      const created = await api('POST', '/api/products', { token, body: product });
      // Register immediately, before any expectation that could fail.
      if (Number.isInteger(created.id)) owned.add(created.id);
      else throw new Error('FR15 setup did not return a product ID');
      const actual = (await list()).find((p) => p.id === created.id);
      expect(productFields(actual), 'API seed must establish its exact valid precondition').toEqual(productFields(product));
      return actual;
    };
    try {
      await use({ token, categories, marker, baseline, list, discover, materialize, create,
        others: async (id) => sorted((await list()).filter((p) => p.id !== id)),
      });
    } finally {
      const errors = [];
      // Also recovers a UI-created record if a write succeeds before an assertion fails.
      try { await discover(); } catch (error) { errors.push(error); }
      for (const id of owned) {
        try {
          const current = (await list()).find((p) => p.id === id);
          if (!current) continue;
          if (!current.description?.includes(marker)) throw new Error(`FR15 cleanup ownership lost for ID ${id}`);
          await api('DELETE', `/api/products/${id}`, { token });
        } catch (error) { errors.push(error); }
      }
      try {
        const remaining = sorted(await list());
        expect(remaining.filter((p) => owned.has(p.id)), 'No owned product may remain after cleanup').toEqual([]);
        expect(remaining, 'Cleanup must preserve the pre-case product collection').toEqual(baseline);
      } catch (error) { errors.push(error); }
      if (errors.length) throw new AggregateError(errors, 'FR15 owned-product cleanup failed');
    }
  },

  adminProducts: async ({ page, productStore }, use) => {
    await page.context().addInitScript(({ origin, token }) => {
      if (location.origin === origin) localStorage.setItem('adminToken', token);
    }, { origin: data.setup.adminBaseURL, token: productStore.token });
    await use(new AdminProductsPage(page));
  },
});

async function attachFeedback(testInfo, feedback) {
  // Status/path/dialog only: no request headers, tokens, storage state or login body.
  await testInfo.attach('product-write-feedback', {
    body: Buffer.from(JSON.stringify(feedback)), contentType: 'application/json',
  });
}

async function submitInvalidAttempt(ui, candidate, scenario, id) {
  const enteredName = await ui.name.inputValue();
  if (scenario.expected.nameLength > data.rules.nameMax && enteredName !== candidate.name) {
    // A correct maxlength/input guard may reject excess characters before submit.
    // Do not submit a truncated, now-valid name and call its save a defect.
    expect(enteredName.length, 'The UI must not accept an oversized name').toBeLessThanOrEqual(data.rules.nameMax);
    return { updates: [], dialogs: [], completion: 'oversized-name-prevented-at-input' };
  }
  await expect(ui.name).toHaveValue(candidate.name);
  await expect(ui.price).toHaveValue(String(candidate.price));
  return ui.submit(id);
}

module.exports = { test, expect, productFields, sorted, attachFeedback, submitInvalidAttempt };
