const { test, expect, productFields, attachFeedback, submitInvalidAttempt, recordProductState } = require('../../fixtures/fr15.fixture');
const data = require('../../test-data/fr15-products.json');

test.use({ baseURL: data.setup.adminBaseURL, trace: 'off' });

test.describe('FR-15 – Reject invalid edits without side effects', () => {
  for (const scenario of data.cases.filter((c) => c.group === 'edit-validation')) {
    test(`${scenario.id} – ${scenario.title}`, async ({ productStore: store, adminProducts: ui }, testInfo) => {
      testInfo.annotations.push({ type: 'SRS', description: `${data.source}; lines ${scenario.ruleLines}` });
      const target = await store.create();
      const observer = await store.create(data.setup.observer);
      const otherBefore = await store.others(target.id);
      const candidate = store.materialize({ ...productFields(target), ...scenario.input });
      await ui.open(store.categories.length);
      await ui.edit(target);
      await ui.fill(candidate);
      await recordProductState(testInfo, 'before-submit', store, ui, { candidate, target, observer });
      const feedback = await submitInvalidAttempt(ui, candidate, scenario, target.id);
      await attachFeedback(testInfo, feedback);
      try {
        await expect.poll(async () => (await store.discover()).find((p) => p.id === target.id), {
          message: `${scenario.id}: invalid edit must leave the original product unchanged`,
        }).toEqual(target);
      } finally {
        await recordProductState(testInfo, 'after-submit', store, ui, { candidate, target, observer });
      }
      expect(await store.others(target.id)).toEqual(otherBefore);
      await ui.expectRow(target, scenario.expected.rowCount);
      await ui.expectRow(observer);
      await ui.open(store.categories.length);
      await ui.expectRow(target, scenario.expected.rowCount);
      await ui.edit(target);
      await ui.expectValues(target);
      await ui.expectRow(observer);
      expect(await store.others(target.id)).toEqual(otherBefore);
    });
  }
});
