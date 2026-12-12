# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: FR-15\create-validation.spec.js >> FR-15 – Reject invalid product creation >> FR15-009 – Không tạo với giá bằng 0
- Location: tests\FR-15\create-validation.spec.js:8:5

# Error details

```
Error: FR15-009: invalid input must not add or alter saved products

FR15-009: invalid input must not add or alter saved products

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 8

@@ -37,6 +37,14 @@
      "id": 5,
      "imageUrl": "https://placehold.co/300x300/png?text=Keychron+Q1",
      "name": "Bàn phím cơ Keychron Q1",
      "price": 4000000,
    },
+   Object {
+     "category_id": 1,
+     "description": "HW04-FR15-e1a508ad-a598-453c-beb0-e89b130424a8-03e64628-6a87-4f6a-9fac-669342ad9e78 baseline description",
+     "id": 71,
+     "imageUrl": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%3E%3Ctitle%3EHW04-FR15-e1a508ad-a598-453c-beb0-e89b130424a8-03e64628-6a87-4f6a-9fac-669342ad9e78%3C%2Ftitle%3E%3C%2Fsvg%3E",
+     "name": "FR15 zero price HW04-FR15-e1a508ad-a598-453c-beb0-e89b130424a8-03e64628-6a87-4f6a-9fac-669342ad9e78",
+     "price": 0,
+   },
  ]

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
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
        - link "Tải file mẫu (template.csv)" [ref=e20] [cursor=pointer]:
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
      - button "Lưu sản phẩm" [active] [ref=e32] [cursor=pointer]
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
            - img "FR15 zero price HW04-FR15-e1a508ad-a598-453c-beb0-e89b130424a8-03e64628-6a87-4f6a-9fac-669342ad9e78" [ref=e83]
          - cell "FR15 zero price HW04-FR15-e1a508ad-a598-453c-beb0-e89b130424a8-03e64628-6a87-4f6a-9fac-669342ad9e78" [ref=e84]
          - cell "0 ₫" [ref=e85]
          - cell [ref=e86]:
            - button "Sửa" [ref=e87] [cursor=pointer]
            - button "Xóa" [ref=e88] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect, sorted, attachFeedback, submitInvalidAttempt, recordProductState } = require('../../fixtures/fr15.fixture');
  2  | const data = require('../../test-data/fr15-products.json');
  3  | 
  4  | test.use({ baseURL: data.setup.adminBaseURL, trace: 'off' });
  5  | 
  6  | test.describe('FR-15 – Reject invalid product creation', () => {
  7  |   for (const scenario of data.cases.filter((c) => c.group === 'create-validation')) {
  8  |     test(`${scenario.id} – ${scenario.title}`, async ({ productStore: store, adminProducts: ui }, testInfo) => {
  9  |       testInfo.annotations.push({ type: 'SRS', description: `${data.source}; lines ${scenario.ruleLines}` });
  10 |       const candidate = store.materialize(scenario.input);
  11 |       const before = sorted(await store.list());
  12 |       await ui.open(store.categories.length);
  13 |       await ui.fill(candidate);
  14 |       await recordProductState(testInfo, 'before-submit', store, ui, { candidate });
  15 |       const feedback = await submitInvalidAttempt(ui, candidate, scenario);
  16 |       await attachFeedback(testInfo, feedback);
  17 |       // Any rejection layer is acceptable. Success/error text alone is not the oracle.
  18 |       try {
  19 |         await expect.poll(async () => sorted(await store.discover()), {
  20 |           message: `${scenario.id}: invalid input must not add or alter saved products`,
> 21 |         }).toEqual(before);
     |            ^ Error: FR15-009: invalid input must not add or alter saved products
  22 |       } finally {
  23 |         await recordProductState(testInfo, 'after-submit', store, ui, { candidate });
  24 |       }
  25 |       await ui.expectRow(candidate, scenario.expected.rowCount);
  26 |       await ui.open(store.categories.length);
  27 |       await ui.expectRow(candidate, scenario.expected.rowCount);
  28 |       expect(sorted(await store.list())).toEqual(before);
  29 |     });
  30 |   }
  31 | });
  32 | 
```