const { test } = require('../../fixtures/fr10.fixture');
const data = require('../../test-data/fr10-orders.json');
const { exerciseOrderCase } = require('./order-checks');

test.use({ trace: 'off', screenshot: 'off' });

test.describe('FR-10 – User cancellation and final states', () => {
  for (const scenario of data.cases.filter((entry) => entry.actor === 'user')) {
    test(`${scenario.id} – ${scenario.title}`, async ({ orderHarness }, testInfo) => {
      const session = await orderHarness.openCase(scenario);
      await exerciseOrderCase(scenario, session, testInfo);
    });
  }
});
