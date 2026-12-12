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

  async submitAndCollectFeedback() {
    const dialogs = [];
    const dialogTasks = [];
    const requests = [];
    const updates = [];
    const onDialog = (dialog) => {
      dialogs.push({ type: dialog.type(), message: dialog.message() });
      const accepted = dialog.accept();
      accepted.catch(() => {}); // The original promise is awaited below.
      dialogTasks.push(accepted);
    };
    const onRequest = (request) => {
      if (request.method() === 'PUT' && new URL(request.url()).pathname === '/api/users/me') {
        requests.push(request);
      }
    };
    this.page.on('dialog', onDialog);
    this.page.on('request', onRequest);
    try {
      await this.updateButton.click();
      // Profile.jsx:40-59 either returns synchronously on validation, or starts
      // axios.put before its first await. A browser-task barrier drains that
      // handler/microtasks; it is not a sleep or an alert requirement.
      await this.page.evaluate(() => undefined);
      let cursor = 0;
      do {
        while (cursor < requests.length) {
          const response = await requests[cursor++].response();
          if (!response) throw new Error('Profile PUT failed before receiving a response');
          const error = await response.finished();
          if (error) throw error;
          updates.push({ method: 'PUT', path: '/api/users/me', status: response.status() });
        }
        await this.page.evaluate(() => undefined);
      } while (cursor < requests.length);
      await Promise.all(dialogTasks);
      return { dialogs, updates, completion: updates.length ? 'put-finished' : 'client-handler-returned' };
    } finally {
      this.page.off('dialog', onDialog);
      this.page.off('request', onRequest);
    }
  }

  async expectValues(profile, email) {
    await expect(this.name).toHaveValue(profile.name);
    await expect(this.phone).toHaveValue(profile.phone);
    await expect(this.address).toHaveValue(profile.shipping_address);
    await expect(this.email).toHaveValue(email);
  }
}

module.exports = { ProfilePage };
