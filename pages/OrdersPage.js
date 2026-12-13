const { expect } = require('@playwright/test');
const data = require('../test-data/fr10-orders.json');

class OrdersPage {
  constructor(page, role) {
    this.page = page;
    this.role = role;
    this.table = page.getByRole('table').filter({ has: page.getByRole('columnheader', {
      name: role === 'admin' ? data.ui.adminTableHeader : data.ui.userTableHeader, exact: true,
    }) });
  }
  row(id) {
    return this.table.getByRole('row').filter({ has: this.page.getByRole('cell', { name: `#${id}`, exact: true }) });
  }
  status(id) { return this.row(id).getByRole('cell').nth(this.role === 'admin' ? 4 : 3); }
  action(id, key) { return this.row(id).getByRole('button', { name: data.ui.actions[key], exact: true }); }
  async open(id) {
    await this.page.goto(this.role === 'admin' ? '/' : '/profile');
    if (this.role === 'admin') {
      await expect(this.page.getByRole('heading', { name: 'EShop Admin', exact: true })).toBeVisible();
      await this.page.locator('li').filter({ hasText: /^Đơn hàng$/ }).click();
    }
    await expect(this.page.getByRole('heading', {
      name: this.role === 'admin' ? data.ui.adminHeading : data.ui.userHistoryHeading, exact: true,
    })).toBeVisible();
    await expect(this.row(id)).toHaveCount(1);
  }
  async state(id) {
    await expect(this.row(id)).toHaveCount(1);
    return { id, statusLabel: (await this.status(id).innerText()).trim(), buttons: await this.row(id).getByRole('button').allTextContents() };
  }
  async captureRow(id) {
    await this.row(id).scrollIntoViewIfNeeded();
    await expect(this.row(id)).toBeVisible();
    return this.row(id).screenshot();
  }
  async perform(id, step) {
    const button = this.action(id, step.actionKey);
    const count = await button.count();
    if (!count) {
      if (!step.buttonMayBeAbsent) throw new Error(`Required UI action unavailable: ${step.actionKey}`);
      return { completion: 'ui-guarded', writes: [], dialogs: [] };
    }
    await expect(button).toHaveCount(1);
    if (!(await button.isVisible()) || !(await button.isEnabled())) {
      if (!step.buttonMayBeAbsent) throw new Error(`Required UI action hidden or disabled: ${step.actionKey}`);
      return { completion: 'ui-guarded', writes: [], dialogs: [] };
    }
    const route = this.role === 'admin' ? `/api/admin/orders/${id}/status` : `/api/orders/${id}/cancel`;
    const requests = [], tasks = [], dialogs = [], writes = [];
    const onRequest = (request) => { if (request.method() === 'PUT' && new URL(request.url()).pathname === route) requests.push(request); };
    const onDialog = (dialog) => { dialogs.push({ type: dialog.type(), message: dialog.message() }); const task = dialog.accept(); task.catch(() => {}); tasks.push(task); };
    this.page.on('request', onRequest); this.page.on('dialog', onDialog);
    try {
      await button.click();
      await this.page.evaluate(() => undefined);
      let cursor = 0;
      do {
        while (cursor < requests.length) {
          const response = await requests[cursor++].response();
          if (!response) throw new Error('Order write did not receive a response');
          const error = await response.finished(); if (error) throw error;
          const body = await response.json();
          writes.push({ path: route, status: response.status(), error: typeof body.error === 'string' ? body.error : null });
        }
        await this.page.evaluate(() => undefined);
      } while (cursor < requests.length);
      await Promise.all(tasks);
      if (!writes.length) throw new Error('Enabled order action did not initiate its expected write; investigate automation');
      return { completion: 'write-finished', writes, dialogs };
    } finally { this.page.off('request', onRequest); this.page.off('dialog', onDialog); }
  }
}

module.exports = { OrdersPage };
