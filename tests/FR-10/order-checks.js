const { expect } = require('@playwright/test');
const data = require('../../test-data/fr10-orders.json');

async function exerciseOrderCase(scenario, session, testInfo) {
  testInfo.annotations.push({ type: 'SRS', description: scenario.requirements.join('; ') });
  const actor = session[scenario.actor];
  for (const [index, step] of scenario.input.sequence.entries()) {
    await session.capture(`step-${index + 1}-before`);
    const feedback = await actor.perform(session.target.id, step);
    await testInfo.attach(`step-${index + 1}-feedback`, { body: Buffer.from(JSON.stringify(feedback)), contentType: 'application/json' });
    const actualSaved = await session.sandbox.read(session.target);
    let readinessError;
    try {
      // Actual API status is a readiness target only; the SRS oracle below stays expectedStatus.
      await expect(actor.status(session.target.id)).toHaveText(data.ui.statusLabels[actualSaved.status]);
    } catch (error) { readinessError = error; }
    await session.capture(`step-${index + 1}-after-action`);
    // Preserve the expected UI oracle before reload, even when API synchronization succeeded.
    await expect.soft(actor.status(session.target.id), 'Actor UI must show the SRS expected state before reload')
      .toHaveText(data.ui.statusLabels[step.expectedStatus]);
    let oracleError;
    try {
      await expect.poll(async () => (await session.sandbox.read(session.target)).status, {
        message: `${scenario.id}: persisted order state must follow SRS`,
      }).toBe(step.expectedStatus);
    } catch (error) { oracleError = error; }

    if (!oracleError && step.accepted && scenario.expected.observerUnchanged) {
      // Verify isolation in the same post-write state before refreshing either page.
      expect.soft(await session.sandbox.read(session.observer)).toEqual(session.observer);
      expect.soft(await session.sandbox.otherFingerprints(session.target.id)).toEqual(session.otherBefore);
      await expect.soft(actor.status(session.observer.id)).toHaveText(data.ui.statusLabels[scenario.expected.observerStatus]);
    }

    // Retain evidence after reload even when a forbidden transition persisted.
    await session.refresh();
    await session.capture(`step-${index + 1}-after-reload`);
    for (const role of ['user', 'admin']) {
      await expect.soft(session[role].status(session.target.id)).toHaveText(data.ui.statusLabels[step.expectedStatus]);
      await expect.soft(session[role].row(session.target.id)).toHaveCount(1);
    }
    const after = await session.sandbox.read(session.target);
    expect.soft(after.user_id, 'A transition must retain the order owner').toBe(session.target.user_id);
    const { status: ignoredActualStatus, ...actualFields } = after;
    const { status: ignoredInitialStatus, ...initialFields } = session.target;
    expect.soft(actualFields, 'A status transition must preserve other target order fields').toEqual(initialFields);
    expect.soft(await session.sandbox.otherFingerprints(session.target.id), 'Non-target orders must remain unchanged')
      .toEqual(session.otherBefore);

    if (step.accepted) {
      expect(feedback.writes.some((r) => r.status >= 200 && r.status < 300), 'Required UI transition must finish successfully').toBe(true);
    } else if (feedback.writes.length && step.requiresErrorOnRequest) {
      for (const response of feedback.writes) {
        expect.soft(response.status, 'An attempted illegal transition must return an error').toBeGreaterThanOrEqual(400);
        expect.soft(typeof response.error === 'string' ? response.error.trim().length : 0, 'Error message must not be empty').toBeGreaterThan(0);
      }
    } else {
      testInfo.annotations.push({ type: 'UI guard', description: `${step.actionKey}: no enabled action; no API rejection coverage claimed` });
    }
    if (oracleError) throw oracleError;
    if (readinessError) throw readinessError;

    if (scenario.expected.observerUnchanged) {
      // Only evaluate the isolation invariant after proving A's successful transition.
      expect(after.status).toBe(step.expectedStatus);
      expect(await session.sandbox.read(session.observer)).toEqual(session.observer);
      expect(await session.sandbox.otherFingerprints(session.target.id)).toEqual(session.otherBefore);
      for (const role of ['user', 'admin']) {
        await expect(session[role].status(session.observer.id)).toHaveText(data.ui.statusLabels[scenario.expected.observerStatus]);
      }
    }
  }
  expect((await session.sandbox.read(session.target)).status).toBe(scenario.expected.status);
}

module.exports = { exerciseOrderCase };
