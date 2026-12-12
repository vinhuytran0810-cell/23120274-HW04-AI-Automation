const { test, expect } = require('../../fixtures/fr04.fixture');
const data = require('../../test-data/fr04-profile.json');
const { ProfilePage } = require('../../pages/ProfilePage');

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
      const feedback = await profile.submitAndAcceptAlert();
      expect(feedback.type).toBe('alert');
      await testInfo.attach('profile-feedback', {
        body: Buffer.from(JSON.stringify(feedback)), contentType: 'application/json',
      });

      const expectedProfile = scenario.expected.profile === '$BASELINE'
        ? data.setup.profile : scenario.expected.profile;
      const readSaved = async () => {
        const saved = await account.readProfile();
        return { name: saved.name, phone: saved.phone, shipping_address: saved.shipping_address };
      };
      // Independent invariants must not disappear behind a primary save failure.
      if (observer) {
        const expectedObserver = scenario.expected.observerProfile === '$OBSERVER_BASELINE'
          ? observer.baseline : scenario.expected.observerProfile;
        expect.soft(await observer.readProfile(), 'Updating A must not change B').toEqual(expectedObserver);
      }
      if (scenario.action === 'submit-check-role') {
        expect.soft((await account.readProfile()).role).toBe(scenario.expected.role);
      }
      await expect.poll(readSaved, { message: `${scenario.id}: persisted profile must follow SRS` }).toEqual(expectedProfile);
      await profile.page.reload();
      await profile.expectValues(expectedProfile, account.email);
    });
  }
});
