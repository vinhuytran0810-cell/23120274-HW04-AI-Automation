const { test, expect } = require('../../fixtures/fr04.fixture');
const data = require('../../test-data/fr04-profile.json');
const { ProfilePage } = require('../../pages/ProfilePage');

test.describe('FR-04 – Personal Profile Management', () => {
  for (const scenario of data.cases) {
    if (scenario.action === 'anonymous') {
      test(`${scenario.id} – ${scenario.title}`, async ({ page }) => {
        const profile = new ProfilePage(page);
        await page.goto('/profile');
        await expect(profile.form).toHaveCount(scenario.expected.profileFormCount);
        await expect(profile.updateButton).toHaveCount(scenario.expected.updateButtonCount);
      });
      continue;
    }

    test(`${scenario.id} – ${scenario.title}`, async ({ profileSession, accountFactory }, testInfo) => {
      const { account, profile } = profileSession;
      if (scenario.action === 'inspect-email') {
        await expect(profile.email).toHaveValue(account.email);
        await expect(profile.email).not.toBeEditable();
        expect((await account.readProfile()).email).toBe(account.email);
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
      await expect.poll(readSaved, { message: `${scenario.id}: persisted profile must follow SRS` }).toEqual(expectedProfile);

      if (observer) {
        expect(await observer.readProfile(), 'Updating A must not change B').toEqual(observer.baseline);
      }
      if (scenario.action === 'submit-check-role') {
        expect((await account.readProfile()).role).toBe(scenario.expected.role);
      }
      await profile.page.reload();
      await profile.expectValues(expectedProfile, account.email);
    });
  }
});
