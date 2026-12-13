const { test: base, expect } = require('@playwright/test');
const data = require('../test-data/fr10-orders.json');
const { createOrderSandbox } = require('./fr10.resources');
const { OrdersPage } = require('../pages/OrdersPage');

const test = base.extend({
  orderHarness: async ({ browser }, use, testInfo) => {
    // Allow all independent negative-state assertions and evidence to finish on slower browsers.
    testInfo.setTimeout(60_000);
    const sandbox = await createOrderSandbox(testInfo.title.match(/FR10-\d+/)?.[0] || 'FR10');
    const contexts = [];
    const openCase = async (scenario) => {
      expect(scenario.input.initialStatus, 'JSON initial-state fields must agree').toBe(scenario.initialStatus);
      expect(scenario.input.actor, 'JSON actor fields must agree').toBe(scenario.actor);
      const owner = await sandbox.createUser();
      const target = await sandbox.createOrder(owner, scenario.initialStatus);
      const observer = scenario.input.observerInitialStatus
        ? await sandbox.createOrder(owner, scenario.input.observerInitialStatus) : null;
      const pages = {};
      for (const role of ['user', 'admin']) {
        const origin = role === 'admin' ? data.runtime.adminBaseURL : data.runtime.webBaseURL;
        const context = await browser.newContext({ baseURL: origin, viewport: { width: 1600, height: 1100 } });
        contexts.push(context);
        await context.addInitScript(({ origin, key, token }) => {
          if (location.origin === origin) localStorage.setItem(key, token);
        }, { origin, key: role === 'admin' ? 'adminToken' : 'token', token: role === 'admin' ? sandbox.adminToken : owner.token });
        pages[role] = new OrdersPage(await context.newPage(), role);
        await pages[role].open(target.id);
        await expect(pages[role].status(target.id)).toHaveText(data.ui.statusLabels[scenario.initialStatus]);
      }
      const otherBefore = await sandbox.otherFingerprints(target.id);
      const capture = async (stage) => {
        const state = {
          stage, caseId: scenario.id, observedAt: new Date().toISOString(),
          target: await sandbox.read(target), observer: observer ? await sandbox.read(observer) : null,
          ui: {},
        };
        for (const role of ['user', 'admin']) {
          state.ui[role] = await pages[role].state(target.id);
          await testInfo.attach(`${scenario.id}-${stage}-${role}-A`, {
            body: await pages[role].captureRow(target.id), contentType: 'image/png',
          });
          if (observer) {
            state.ui[role].observer = await pages[role].state(observer.id);
            await testInfo.attach(`${scenario.id}-${stage}-${role}-B`, {
              body: await pages[role].captureRow(observer.id), contentType: 'image/png',
            });
          }
        }
        await testInfo.attach(`${scenario.id}-${stage}-state`, { body: Buffer.from(JSON.stringify(state)), contentType: 'application/json' });
      };
      return { ...pages, sandbox, target, observer, otherBefore, capture,
        refresh: async () => { await pages.user.open(target.id); await pages.admin.open(target.id); },
      };
    };
    try { await use({ openCase }); }
    finally {
      // Stop browser work before taking the cleanup database write lock.
      const closed = await Promise.allSettled(contexts.map((context) => context.close()));
      const cleanup = await sandbox.cleanup();
      await testInfo.attach('FR10-owned-cleanup', { body: Buffer.from(JSON.stringify(cleanup)), contentType: 'application/json' });
      const closeFailure = closed.find((result) => result.status === 'rejected');
      if (closeFailure) throw closeFailure.reason;
    }
  },
});

module.exports = { test, expect };
