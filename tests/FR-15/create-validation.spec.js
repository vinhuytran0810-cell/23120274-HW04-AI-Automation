const { test, expect, sorted, attachFeedback, submitInvalidAttempt, recordProductState } = require('../../fixtures/fr15.fixture');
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
      await recordProductState(testInfo, 'before-submit', store, ui, { candidate });
      const feedback = await submitInvalidAttempt(ui, candidate, scenario);
      await attachFeedback(testInfo, feedback);
      // Any rejection layer is acceptable. Success/error text alone is not the oracle.
      try {
        await expect.poll(async () => sorted(await store.discover()), {
          message: `${scenario.id}: invalid input must not add or alter saved products`,
        }).toEqual(before);
      } finally {
        await recordProductState(testInfo, 'after-submit', store, ui, { candidate });
      }
      await ui.expectRow(candidate, scenario.expected.rowCount);
      await ui.open(store.categories.length);
      await ui.expectRow(candidate, scenario.expected.rowCount);
      expect(sorted(await store.list())).toEqual(before);
    });
  }
});
