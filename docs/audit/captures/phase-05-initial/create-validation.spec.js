const { test, expect, sorted, attachFeedback } = require('../../fixtures/fr15.fixture');
const data = require('../../test-data/fr15-products.json');

test.use({ baseURL: data.setup.adminBaseURL, trace: 'off' });

test.describe('FR-15 – Reject invalid product creation', () => {
  for (const scenario of data.cases.filter((c) => c.group === 'create-validation')) {
    test(`${scenario.id} – ${scenario.title}`, async ({ productStore: store, adminProducts: ui }, testInfo) => {
      testInfo.annotations.push({ type: 'SRS', description: `${data.source}; lines ${scenario.ruleLines}` });
      const candidate = store.materialize(scenario.input);
      const before = sorted(await store.list());
      await ui.open(store.categories.length);
      await ui.fill(candidate);
      // Prove a 256-character value reached the real control; do not force-fill beyond maxlength.
      await expect(ui.name).toHaveValue(candidate.name);
      await expect(ui.price).toHaveValue(String(candidate.price));
      const feedback = await ui.submit();
      await attachFeedback(testInfo, feedback);
      // Any rejection layer is acceptable. Success/error text alone is not the oracle.
      await expect.poll(async () => sorted(await store.discover()), {
        message: `${scenario.id}: invalid input must not add or alter saved products`,
      }).toEqual(before);
      await ui.expectRow(candidate, scenario.expected.rowCount);
      await ui.open(store.categories.length);
      await ui.expectRow(candidate, scenario.expected.rowCount);
      expect(sorted(await store.list())).toEqual(before);
    });
  }
});
