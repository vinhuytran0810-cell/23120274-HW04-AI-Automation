const { expect } = require('@playwright/test');

class ProfilePage {
  constructor(page) {
    this.page = page;
    this.updateButton = page.getByRole('button', { name: 'Cập nhật', exact: true });
    this.form = page.locator('form').filter({ has: this.updateButton });
    // Actual labels are siblings without htmlFor/id; use their parent field group.
    this.email = this.form.locator('label').filter({ hasText: /^Email \(Không đổi\)$/ }).locator('..').locator('input');
    this.name = this.form.locator('label').filter({ hasText: /^Họ Tên$/ }).locator('..').locator('input');
    this.phone = this.form.getByPlaceholder('VD: 0912345678', { exact: true });
    this.address = this.form.getByPlaceholder('Nhập địa chỉ của bạn', { exact: true });
  }

  async signIn(account) {
    await this.page.goto('/login');
    const field = (label) => this.page.locator('label').filter({ hasText: label }).locator('..').locator('input');
    await field(/^Username$/).fill(account.email);
    await field(/^Mật khẩu$/).fill(account.password);
    await this.page.getByRole('button', { name: 'Sign In', exact: true }).click();
    await expect(this.page).toHaveURL(/\/$/);
    await expect(this.page.locator('a[href="/profile"]')).toBeVisible();
  }

  async open() {
    await this.page.goto('/profile');
    await expect(this.page.getByRole('heading', { name: 'Hồ sơ của bạn', exact: true })).toBeVisible();
  }

  async fill(input) {
    if (Object.hasOwn(input, 'name')) await this.name.fill(input.name);
    if (Object.hasOwn(input, 'phone')) await this.phone.fill(input.phone);
    if (Object.hasOwn(input, 'shipping_address')) await this.address.fill(input.shipping_address);
  }

  async submitAndAcceptAlert() {
    // Accept within the event callback, before waiting for click to finish.
    const feedback = this.page.waitForEvent('dialog').then(async (dialog) => {
      const result = { type: dialog.type(), message: dialog.message() };
      await dialog.accept();
      return result;
    });
    const [, result] = await Promise.all([this.updateButton.click(), feedback]);
    return result;
  }

  async expectValues(profile, email) {
    await expect(this.name).toHaveValue(profile.name);
    await expect(this.phone).toHaveValue(profile.phone);
    await expect(this.address).toHaveValue(profile.shipping_address);
    await expect(this.email).toHaveValue(email);
  }
}

module.exports = { ProfilePage };
