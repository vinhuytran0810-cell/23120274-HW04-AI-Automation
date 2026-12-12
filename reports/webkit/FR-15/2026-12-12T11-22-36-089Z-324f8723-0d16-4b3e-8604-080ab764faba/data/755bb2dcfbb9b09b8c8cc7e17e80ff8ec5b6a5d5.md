# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: FR-15\crud.spec.js >> FR-15 – CRUD and valid boundaries >> FR15-002 – Xem danh sách và thông tin sản phẩm
- Location: tests\FR-15\crud.spec.js:8:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('table').filter({ has: getByRole('columnheader', { name: 'Tên SP', exact: true }) }).locator('tbody tr').filter({ has: locator('img[src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%3E%3Ctitle%3EHW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4%3C%2Ftitle%3E%3C%2Fsvg%3E"]') }).getByRole('cell', { name: 'FR15 baseline HW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4', exact: true })
Expected: visible
Error: strict mode violation: getByRole('table').filter({ has: getByRole('columnheader', { name: 'Tên SP', exact: true }) }).locator('tbody tr').filter({ has: locator('img[src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%3E%3Ctitle%3EHW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4%3C%2Ftitle%3E%3C%2Fsvg%3E"]') }).getByRole('cell', { name: 'FR15 baseline HW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4', exact: true }) resolved to 2 elements:
    1) <td class="p-3">…</td> aka getByRole('cell', { name: 'FR15 baseline HW04-FR15-' }).first()
    2) <td class="p-3">FR15 baseline HW04-FR15-326c5f20-afd6-48e1-a0d4-4…</td> aka getByText('FR15 baseline HW04-FR15-')

Call log:
  - Expect "toBeVisible" getByRole('table').filter({ has: getByRole('columnheader', { name: 'Tên SP', exact: true }) }).locator('tbody tr').filter({ has: locator('img[src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%3E%3Ctitle%3EHW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4%3C%2Ftitle%3E%3C%2Fsvg%3E"]') }).getByRole('cell', { name: 'FR15 baseline HW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4', exact: true }) with timeout 5000ms
  - waiting for getByRole('table').filter({ has: getByRole('columnheader', { name: 'Tên SP', exact: true }) }).locator('tbody tr').filter({ has: locator('img[src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%3E%3Ctitle%3EHW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4%3C%2Ftitle%3E%3C%2Fsvg%3E"]') }).getByRole('cell', { name: 'FR15 baseline HW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - heading "EShop Admin" [level=1] [ref=e5]
    - list [ref=e6]:
      - listitem [ref=e7] [cursor=pointer]: Dashboard
      - listitem [ref=e8] [cursor=pointer]: Danh mục
      - listitem [ref=e9] [cursor=pointer]: Sản phẩm
      - listitem [ref=e10] [cursor=pointer]: Mã Giảm Giá
      - listitem [ref=e11] [cursor=pointer]: Đơn hàng
      - listitem [ref=e12] [cursor=pointer]: Người dùng
      - listitem [ref=e13] [cursor=pointer]: Đăng xuất
  - generic [ref=e15]:
    - heading "Quản lý Sản phẩm" [level=2] [ref=e16]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "📂 Import sản phẩm từ CSV" [level=3] [ref=e19]
        - link "Tải file mẫu (template.csv)" [ref=e20]:
          - /url: data:text/csv;charset=utf-8,…
      - generic [ref=e21]:
        - button "Choose File" [ref=e22]
        - button "Import 0 sản phẩm" [disabled] [ref=e23]
    - generic [ref=e24]:
      - heading "Thêm sản phẩm mới" [level=3] [ref=e25]
      - generic [ref=e26]:
        - textbox "Tên sản phẩm" [required] [ref=e27]
        - spinbutton "Giá tiền" [ref=e28]
        - textbox "URL Ảnh" [ref=e29]
        - textbox "Mô tả" [ref=e30]
        - combobox [ref=e31]:
          - option "Điện thoại" [selected]
          - option "Laptop"
          - option "Phụ kiện"
      - button "Lưu sản phẩm" [ref=e32] [cursor=pointer]
    - table [ref=e33]:
      - rowgroup [ref=e34]:
        - row [ref=e35]:
          - columnheader "Ảnh" [ref=e36]
          - columnheader "Tên SP" [ref=e37]
          - columnheader "Giá" [ref=e38]
          - columnheader "Hành động" [ref=e39]
      - rowgroup [ref=e40]:
        - row [ref=e41]:
          - cell [ref=e42]:
            - img "iPhone 15 Pro Max" [ref=e43]
          - cell "iPhone 15 Pro Max" [ref=e44]
          - cell "30000000 ₫" [ref=e45]
          - cell [ref=e46]:
            - button "Sửa" [ref=e47] [cursor=pointer]
            - button "Xóa" [ref=e48] [cursor=pointer]
        - row [ref=e49]:
          - cell [ref=e50]:
            - img "Samsung Galaxy S24 Ultra" [ref=e51]
          - cell "Samsung Galaxy S24 Ultra" [ref=e52]
          - cell "28000000 ₫" [ref=e53]
          - cell [ref=e54]:
            - button "Sửa" [ref=e55] [cursor=pointer]
            - button "Xóa" [ref=e56] [cursor=pointer]
        - row [ref=e57]:
          - cell [ref=e58]:
            - img "MacBook Pro M3" [ref=e59]
          - cell "MacBook Pro M3" [ref=e60]
          - cell "45000000 ₫" [ref=e61]
          - cell [ref=e62]:
            - button "Sửa" [ref=e63] [cursor=pointer]
            - button "Xóa" [ref=e64] [cursor=pointer]
        - row [ref=e65]:
          - cell [ref=e66]:
            - img "Tai nghe AirPods Pro 2" [ref=e67]
          - cell "Tai nghe AirPods Pro 2" [ref=e68]
          - cell "6000000 ₫" [ref=e69]
          - cell [ref=e70]:
            - button "Sửa" [ref=e71] [cursor=pointer]
            - button "Xóa" [ref=e72] [cursor=pointer]
        - row [ref=e73]:
          - cell [ref=e74]:
            - img "Bàn phím cơ Keychron Q1" [ref=e75]
          - cell "Bàn phím cơ Keychron Q1" [ref=e76]
          - cell "4000000 ₫" [ref=e77]
          - cell [ref=e78]:
            - button "Sửa" [ref=e79] [cursor=pointer]
            - button "Xóa" [ref=e80] [cursor=pointer]
        - row [ref=e81]:
          - cell [ref=e82]:
            - img "FR15 baseline HW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4" [ref=e83]
          - cell "FR15 baseline HW04-FR15-326c5f20-afd6-48e1-a0d4-44fa83976034-e22a8452-efcb-4d05-a3c7-dde2c4db2db4" [ref=e84]
          - cell "125000 ₫" [ref=e85]
          - cell [ref=e86]:
            - button "Sửa" [ref=e87] [cursor=pointer]
            - button "Xóa" [ref=e88] [cursor=pointer]
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | 
  3   | class AdminProductsPage {
  4   |   constructor(page) {
  5   |     this.page = page;
  6   |     this.save = page.getByRole('button', { name: 'Lưu sản phẩm', exact: true });
  7   |     this.form = page.locator('form').filter({ has: this.save });
  8   |     this.name = this.form.getByPlaceholder('Tên sản phẩm', { exact: true });
  9   |     this.price = this.form.getByPlaceholder('Giá tiền', { exact: true });
  10  |     this.description = this.form.getByPlaceholder('Mô tả', { exact: true });
  11  |     this.image = this.form.getByPlaceholder('URL Ảnh', { exact: true });
  12  |     this.category = this.form.getByRole('combobox');
  13  |     this.table = page.getByRole('table').filter({
  14  |       has: page.getByRole('columnheader', { name: 'Tên SP', exact: true }),
  15  |     });
  16  |   }
  17  | 
  18  |   async open(categoryCount) {
  19  |     await this.page.goto('/');
  20  |     await expect(this.page.getByRole('heading', { name: 'EShop Admin', exact: true })).toBeVisible();
  21  |     await this.page.locator('li').filter({ hasText: /^Sản phẩm$/ }).click();
  22  |     await expect(this.page.getByRole('heading', { name: 'Quản lý Sản phẩm', exact: true })).toBeVisible();
  23  |     // fetchData loads products before categories; options signal both loads finished.
  24  |     await expect(this.category.getByRole('option')).toHaveCount(categoryCount);
  25  |     await expect(this.table).toBeVisible();
  26  |   }
  27  | 
  28  |   row(product) {
  29  |     // A unique, valid inline SVG is fixture identity, not a positional row selector.
  30  |     // Its src remains stable even if an implementation changes another row's name.
  31  |     return this.table.locator('tbody tr').filter({
  32  |       has: this.page.locator(`img[src=${JSON.stringify(product.imageUrl)}]`),
  33  |     });
  34  |   }
  35  | 
  36  |   async edit(product) {
  37  |     await this.row(product).getByRole('button', { name: 'Sửa', exact: true }).click();
  38  |     await expect(this.form.getByRole('heading', { name: 'Sửa sản phẩm', exact: true })).toBeVisible();
  39  |   }
  40  | 
  41  |   async fill(input) {
  42  |     if (Object.hasOwn(input, 'name')) await this.name.fill(input.name);
  43  |     if (Object.hasOwn(input, 'price')) await this.price.fill(String(input.price));
  44  |     if (Object.hasOwn(input, 'description')) await this.description.fill(input.description);
  45  |     if (Object.hasOwn(input, 'imageUrl')) await this.image.fill(input.imageUrl);
  46  |     if (Object.hasOwn(input, 'category_id')) await this.category.selectOption(String(input.category_id));
  47  |   }
  48  | 
  49  |   async expectRow(product, count = 1, { soft = false } = {}) {
  50  |     const check = soft ? expect.soft : expect;
  51  |     const row = this.row(product);
  52  |     await check(row).toHaveCount(count);
  53  |     if (count) {
> 54  |       await check(row.getByRole('cell', { name: product.name, exact: true })).toBeVisible();
      |                                                                               ^ Error: expect(locator).toBeVisible() failed
  55  |       await check(row.getByRole('cell', { name: `${product.price} ₫`, exact: true })).toBeVisible();
  56  |     }
  57  |   }
  58  | 
  59  |   async expectValues(product) {
  60  |     await expect(this.name).toHaveValue(product.name);
  61  |     await expect(this.price).toHaveValue(String(product.price));
  62  |     await expect(this.description).toHaveValue(product.description);
  63  |     await expect(this.image).toHaveValue(product.imageUrl);
  64  |     await expect(this.category).toHaveValue(String(product.category_id));
  65  |   }
  66  | 
  67  |   async categoryOptions() {
  68  |     return this.category.getByRole('option').evaluateAll((options) => options.map((o) => ({
  69  |       id: Number(o.value), name: o.textContent,
  70  |     })));
  71  |   }
  72  | 
  73  |   async write(method, id, click) {
  74  |     const path = id == null ? '/api/products' : `/api/products/${id}`;
  75  |     const requests = [];
  76  |     const dialogs = [];
  77  |     const dialogTasks = [];
  78  |     const updates = [];
  79  |     const onRequest = (request) => {
  80  |       if (request.method() === method && new URL(request.url()).pathname === path) requests.push(request);
  81  |     };
  82  |     const onDialog = (dialog) => {
  83  |       dialogs.push({ type: dialog.type(), message: dialog.message() });
  84  |       const task = dialog.accept();
  85  |       task.catch(() => {});
  86  |       dialogTasks.push(task);
  87  |     };
  88  |     this.page.on('request', onRequest);
  89  |     this.page.on('dialog', onDialog);
  90  |     try {
  91  |       await click();
  92  |       // App.jsx sends axios writes synchronously before the handler's first await.
  93  |       // A browser task barrier observes validation returns without a fixed sleep.
  94  |       await this.page.evaluate(() => undefined);
  95  |       let cursor = 0;
  96  |       do {
  97  |         while (cursor < requests.length) {
  98  |           const response = await requests[cursor++].response();
  99  |           if (!response) throw new Error(`FR15 ${method} did not receive a response`);
  100 |           const error = await response.finished();
  101 |           if (error) throw error;
  102 |           updates.push({ method, path, status: response.status() });
  103 |         }
  104 |         await this.page.evaluate(() => undefined);
  105 |       } while (cursor < requests.length);
  106 |       await Promise.all(dialogTasks);
  107 |       if (method !== 'DELETE' && updates.some((r) => r.status >= 200 && r.status < 300)) {
  108 |         // Form reset is an implementation readiness signal, not the business oracle.
  109 |         await expect(this.name).toHaveValue('');
  110 |       }
  111 |       return { updates, dialogs };
  112 |     } finally {
  113 |       this.page.off('request', onRequest);
  114 |       this.page.off('dialog', onDialog);
  115 |     }
  116 |   }
  117 | 
  118 |   async submit(id) {
  119 |     return this.write(id == null ? 'POST' : 'PUT', id, () => this.save.click());
  120 |   }
  121 | 
  122 |   async remove(product) {
  123 |     return this.write('DELETE', product.id, () => this.row(product).getByRole('button', {
  124 |       name: 'Xóa', exact: true,
  125 |     }).click());
  126 |   }
  127 | }
  128 | 
  129 | module.exports = { AdminProductsPage };
  130 | 
```