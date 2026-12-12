const { expect } = require('@playwright/test');

class AdminProductsPage {
  constructor(page) {
    this.page = page;
    this.save = page.getByRole('button', { name: 'Lưu sản phẩm', exact: true });
    this.form = page.locator('form').filter({ has: this.save });
    this.name = this.form.getByPlaceholder('Tên sản phẩm', { exact: true });
    this.price = this.form.getByPlaceholder('Giá tiền', { exact: true });
    this.description = this.form.getByPlaceholder('Mô tả', { exact: true });
    this.image = this.form.getByPlaceholder('URL Ảnh', { exact: true });
    this.category = this.form.getByRole('combobox');
    this.table = page.getByRole('table').filter({
      has: page.getByRole('columnheader', { name: 'Tên SP', exact: true }),
    });
  }

  async open(categoryCount) {
    await this.page.goto('/');
    await expect(this.page.getByRole('heading', { name: 'EShop Admin', exact: true })).toBeVisible();
    await this.page.locator('li').filter({ hasText: /^Sản phẩm$/ }).click();
    await expect(this.page.getByRole('heading', { name: 'Quản lý Sản phẩm', exact: true })).toBeVisible();
    // fetchData loads products before categories; options signal both loads finished.
    await expect(this.category.getByRole('option')).toHaveCount(categoryCount);
    await expect(this.table).toBeVisible();
  }

  row(product) {
    // A unique, valid inline SVG is fixture identity, not a positional row selector.
    // Its src remains stable even if an implementation changes another row's name.
    return this.table.locator('tbody tr').filter({
      has: this.page.locator(`img[src=${JSON.stringify(product.imageUrl)}]`),
    });
  }

  async edit(product) {
    await this.row(product).getByRole('button', { name: 'Sửa', exact: true }).click();
    await expect(this.form.getByRole('heading', { name: 'Sửa sản phẩm', exact: true })).toBeVisible();
  }

  nameCell(product) {
    // Verified headers: image, name, price, actions. Image alt duplicates the name
    // in accessibility queries, so select the actual text column within the SVG row.
    return this.row(product).getByRole('cell').nth(1);
  }

  priceCell(product) {
    return this.row(product).getByRole('cell').nth(2);
  }

  async fill(input) {
    if (Object.hasOwn(input, 'name')) await this.name.fill(input.name);
    if (Object.hasOwn(input, 'price')) await this.price.fill(String(input.price));
    if (Object.hasOwn(input, 'description')) await this.description.fill(input.description);
    if (Object.hasOwn(input, 'imageUrl')) await this.image.fill(input.imageUrl);
    if (Object.hasOwn(input, 'category_id')) await this.category.selectOption(String(input.category_id));
  }

  async expectRow(product, count = 1, { soft = false } = {}) {
    const check = soft ? expect.soft : expect;
    const row = this.row(product);
    await check(row).toHaveCount(count);
    if (count) {
      await check(this.nameCell(product)).toHaveText(product.name);
      await check(this.priceCell(product)).toHaveText(`${product.price} ₫`);
    }
  }

  async expectValues(product) {
    await expect(this.name).toHaveValue(product.name);
    await expect(this.price).toHaveValue(String(product.price));
    await expect(this.description).toHaveValue(product.description);
    await expect(this.image).toHaveValue(product.imageUrl);
    await expect(this.category).toHaveValue(String(product.category_id));
  }

  async categoryOptions() {
    return this.category.getByRole('option').evaluateAll((options) => options.map((o) => ({
      id: Number(o.value), name: o.textContent,
    })));
  }

  async write(method, id, click) {
    const path = id == null ? '/api/products' : `/api/products/${id}`;
    const requests = [];
    const dialogs = [];
    const dialogTasks = [];
    const updates = [];
    const onRequest = (request) => {
      if (request.method() === method && new URL(request.url()).pathname === path) requests.push(request);
    };
    const onDialog = (dialog) => {
      dialogs.push({ type: dialog.type(), message: dialog.message() });
      const task = dialog.accept();
      task.catch(() => {});
      dialogTasks.push(task);
    };
    this.page.on('request', onRequest);
    this.page.on('dialog', onDialog);
    try {
      await click();
      // App.jsx sends axios writes synchronously before the handler's first await.
      // A browser task barrier observes validation returns without a fixed sleep.
      await this.page.evaluate(() => undefined);
      let cursor = 0;
      do {
        while (cursor < requests.length) {
          const response = await requests[cursor++].response();
          if (!response) throw new Error(`FR15 ${method} did not receive a response`);
          const error = await response.finished();
          if (error) throw error;
          updates.push({ method, path, status: response.status() });
        }
        await this.page.evaluate(() => undefined);
      } while (cursor < requests.length);
      await Promise.all(dialogTasks);
      if (method !== 'DELETE' && updates.some((r) => r.status >= 200 && r.status < 300)) {
        // Form reset is an implementation readiness signal, not the business oracle.
        await expect(this.name).toHaveValue('');
      }
      return { updates, dialogs };
    } finally {
      this.page.off('request', onRequest);
      this.page.off('dialog', onDialog);
    }
  }

  async submit(id) {
    return this.write(id == null ? 'POST' : 'PUT', id, () => this.save.click());
  }

  async remove(product) {
    return this.write('DELETE', product.id, () => this.row(product).getByRole('button', {
      name: 'Xóa', exact: true,
    }).click());
  }
}

module.exports = { AdminProductsPage };
