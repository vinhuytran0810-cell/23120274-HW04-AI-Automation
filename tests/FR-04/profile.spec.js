const { test, expect } = require('../../fixtures/fr04.fixture');
const data = require('../../test-data/fr04-profile.json');
const { ProfilePage } = require('../../pages/ProfilePage');

// Login responses contain JWT/password fields. Keep network traces out of the
// public feature reports; retain actual UI screenshots and selected JSON evidence.
test.use({ trace: 'off' });

test.describe('FR-04 – Personal Profile Management', () => {
  for (const scenario of data.cases) {
    if (scenario.action === 'anonymous') {
      test(`${scenario.id} – ${scenario.title}`, async ({ page }) => {
        const profile = new ProfilePage(page);
        await page.goto('/profile');
        // Wait for React to render before asserting the absence of update controls.
        await expect(page.locator('a[href="/login"]')).toBeVisible();
        await expect(profile.form).toHaveCount(scenario.expected.profileFormCount);
        await expect(profile.updateButton).toHaveCount(scenario.expected.updateButtonCount);
      });
      continue;
    }

    test(`${scenario.id} – ${scenario.title}`, async ({ profileSession, accountFactory }, testInfo) => {
      const { account, profile } = profileSession;
      testInfo.annotations.push({ type: 'requirements', description: scenario.requirements.join(', ') });
      if (scenario.action === 'inspect-email') {
        const expectedEmail = scenario.expected.email === '$ACCOUNT_EMAIL'
          ? account.email : scenario.expected.email;
        await expect(profile.email).toHaveValue(expectedEmail);
        await expect(profile.email).toBeEditable({ editable: scenario.expected.editable });
        expect((await account.readProfile()).email).toBe(expectedEmail);
        return;
      }

      const observer = scenario.action === 'submit-with-observer'
        ? await accountFactory(data.setup.observerProfile) : null;
      await profile.fill(scenario.input);
      const feedback = await test.step('Submit profile through the Web UI', () => profile.submitAndCollectFeedback());
      await testInfo.attach('profile-feedback', {
        body: Buffer.from(JSON.stringify(feedback)), contentType: 'application/json',
      });

      const expectedProfile = scenario.expected.profile === '$BASELINE'
        ? data.setup.profile : scenario.expected.profile;
      let actualProfile;
      const readSaved = async () => {
        const saved = await account.readProfile();
        actualProfile = { name: saved.name, phone: saved.phone, shipping_address: saved.shipping_address };
        return actualProfile;
      };
      try {
        await expect.poll(readSaved, { message: `${scenario.id}: persisted profile must follow SRS` }).toEqual(expectedProfile);
      } finally {
        await testInfo.attach('profile-persistence', {
          body: Buffer.from(JSON.stringify({ caseId: scenario.id, expected: expectedProfile, actual: actualProfile })),
          contentType: 'application/json',
        });
      }
      // Only evaluate post-update invariants after the own-profile save matched.
      if (observer) {
        expect(feedback.updates.some((update) => update.status >= 200 && update.status < 300), 'Own update must complete successfully before ownership invariant').toBe(true);
        const expectedObserver = scenario.expected.observerProfile === '$OBSERVER_BASELINE'
          ? observer.baseline : scenario.expected.observerProfile;
        expect(await observer.readProfile(), 'Updating A must not change B').toEqual(expectedObserver);
      }
      if (scenario.action === 'submit-check-role') {
        expect(feedback.updates.some((update) => update.status >= 200 && update.status < 300), 'Own update must complete successfully before role invariant').toBe(true);
        expect((await account.readProfile()).role).toBe(scenario.expected.role);
      }
      await profile.page.reload();
      await profile.expectValues(expectedProfile, account.email);
    });
  }
});
