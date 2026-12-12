# Phase 03 – Thiết lập SUT và Playwright

Trạng thái: **PENDING_HUMAN_REVIEW**. Người dùng đã cho phép Phase 03 với phạm vi cài đặt, khởi chạy, kiểm tra đăng nhập và browser/report readiness. Đây không phải phase triển khai test nghiệp vụ dù roadmap cũ trong `AGENTS.md` dùng tên khác. Không cần yêu cầu test case HW02 cho công việc này; không chuyển sang phase tiếp theo.

Đã đọc `AGENTS.md`, hai skill `web-automation-testing`, `ai-audit-logging`, và hai báo cáo Phase 02. SUT (System Under Test) ở `eshop-sut/`, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Thời gian quan sát cấu hình/service: `2026-12-12T14:28:30.2405197+07:00`. Những timestamp bên dưới có hậu tố `Z` dùng UTC, tương ứng giờ Asia/Saigon cộng 7 giờ.

## 1. Dependencies đã cài thực tế

| Vị trí | Lệnh đã chạy | Kết quả |
| --- | --- | --- |
| `eshop-sut/backend` | `npm.cmd ci --no-audit --no-fund` | Exit 0; thêm 135 package |
| `eshop-sut/frontend-web` | `npm.cmd ci --no-audit --no-fund` | Exit 0; thêm 225 package |
| `eshop-sut/frontend-admin` | `npm.cmd ci --no-audit --no-fund` | Exit 0; thêm 225 package |
| Gốc HW04 | `npm.cmd install --save-dev --save-exact @playwright/test --no-audit --no-fund` | Exit 0; thêm 3 package; khóa `@playwright/test` ở `1.66.0` |

Tạo `package.json` tối thiểu ở root, `private: true`, JavaScript CommonJS; npm tạo `package-lock.json`. Dependency trực tiếp duy nhất của root là `@playwright/test`. Không chạy initializer sinh example tests hoặc cấu hình CI. Không cài `frontend-mobile` và đã xác nhận không có `frontend-mobile/node_modules`.

`npm ls --depth=0` xác nhận:

- Backend: body-parser 2.2.2, cors 2.8.6, express 5.2.1, jsonwebtoken 9.0.3, sqlite3 6.0.1.
- Cả web/admin: React và React DOM 19.2.6, Vite 8.0.12, plugin React 6.0.1, Axios 1.16.1, React Router DOM 7.15.0, Tailwind 3.4.19; các dev dependency khác đúng lockfile.
- Node.js `v24.11.1`, npm `11.6.2` và Git `2.51.2.windows.1` đã được kiểm tra trong các bước môi trường; không nâng cấp các công cụ này.

Backend install có cảnh báo `prebuild-install@7.1.3` deprecated, nhưng cài đặt và chạy SQLite thành công; không sửa hay thay dependency SUT để xử lý cảnh báo. Các lệnh dùng `--no-audit` nên không có kết luận về npm vulnerability audit.

Browser được cài bằng lệnh local CLI, không tải thêm phiên bản Playwright qua npx:

```powershell
.\node_modules\.bin\playwright.cmd install chromium firefox webkit
```

Exit 0. Các bản đã tải/được khởi chạy:

| Browser | Phiên bản thực tế | Revision/cache |
| --- | --- | --- |
| Chromium | 160.0.8195.19 | `chromium-1259`, `chromium_headless_shell-1259` |
| Firefox | 162.0 | `firefox-1586` |
| WebKit | 27.2 | `webkit-2405` |

Cache browser ở `C:\Users\PC\AppData\Local\ms-playwright\`, ngoài Git HW04. Không cài browser có thương hiệu vào hệ thống hoặc mobile runtime.

## 2. Sao lưu SQLite trước startup

Đã sao lưu bằng Python SQLite backup API, mở nguồn với URI `mode=ro`, **trước khi khởi động backend**. Không chạy `database.js` riêng.

- Bản sao: `evidence/backups/database-before-phase03-20261212T072123710127Z.sqlite`.
- `PRAGMA quick_check` trên bản sao: `ok`.
- Bản sao có 2 users, 3 categories, 5 products, 3 orders.
- SHA-256 bản sao: `4e88a1b94aa3c62b7335883a6e74d7a0e7654d012cf5251cbe8070ce1e8feb37`.
- Kiểm tra sau startup xác nhận bản sao còn tồn tại và vẫn có 3 orders.

Backend import `database.js` sẽ drop/recreate/seed bảng. Sau startup, DB đang phục vụ có 2 users, 3 categories, 5 products và **0 orders**. Đây là thay đổi dữ liệu do cơ chế startup đã biết, không phải sửa code, và không tự phục hồi bản cũ khi server đang chạy.

Bản sao nằm trong `evidence/` bị ignore để tránh đưa database chứa dữ liệu/tài khoản lên public GitHub. Đây là bản sao local thật, không phải artifact đã push. Trước mỗi lần backend restart cần sao lưu nhất quán mới; việc chép DB cũ vào rồi restart sẽ lại bị source reset. Nếu sau này cần phục hồi, phải dừng đúng backend và xử lý quy trình startup/reset trong phạm vi được cho phép; chưa làm việc đó ở phase này.

## 3. Khởi chạy SUT và URL thực tế

Đã dùng `Start-Process -WindowStyle Hidden` với Node, thư mục làm việc riêng và log stdout/stderr ở `tmp/setup/`. Không chạy `run_servers.sh`, không kill toàn bộ process Node và không thay đổi source SUT.

| Service | Working directory | Lệnh thực tế | URL | PID lúc kiểm tra |
| --- | --- | --- | --- | --- |
| Backend | `eshop-sut/backend` | `node server.js` | `http://localhost:3000` | 30396 |
| Web | `eshop-sut/frontend-web` | `node node_modules/vite/bin/vite.js --host localhost --port 5173 --strictPort` | `http://localhost:5173/` | 32932 |
| Admin | `eshop-sut/frontend-admin` | `node node_modules/vite/bin/vite.js --host localhost --port 5174 --strictPort` | `http://localhost:5174/` | 15260 |

Thông tin process/command/time thực tế: `tmp/setup/services.json`. Log: `tmp/setup/{backend,web,admin}.{stdout,stderr}.log`. Backend báo đã initialized/seeded và lắng nghe cổng 3000; Vite báo sẵn sàng tại hai URL trên. Kiểm tra TCP xác nhận backend listen `::` cổng 3000, web/admin listen `::1` cổng 5173/5174. Vite dùng strictPort để không âm thầm đổi cổng. Các service được để chạy cho người dùng review; PID có thể thay đổi hoặc process có thể kết thúc sau phiên làm việc, nên kiểm tra lại trước khi dùng.

Để dùng lại bằng ba terminal PowerShell, sau khi đã sao lưu DB và xác nhận cổng trống:

```powershell
# Terminal backend – startup sẽ reset dữ liệu!
Set-Location E:\KiemThu\HW04\eshop-sut\backend
node server.js
```

```powershell
# Terminal Web
Set-Location E:\KiemThu\HW04\eshop-sut\frontend-web
node node_modules/vite/bin/vite.js --host localhost --port 5173 --strictPort
```

```powershell
# Terminal Admin
Set-Location E:\KiemThu\HW04\eshop-sut\frontend-admin
node node_modules/vite/bin/vite.js --host localhost --port 5174 --strictPort
```

Không chạy thêm các lệnh này trong khi instance hiện tại còn hoạt động. Cấu hình Playwright không có `webServer` tự động, vì startup backend có tác dụng reset DB.

## 4. Service và đăng nhập đã xác minh

Script hạ tầng [scripts/check-environment.js](../../scripts/check-environment.js), chạy bằng:

```powershell
Set-Location E:\KiemThu\HW04
npm.cmd run check:environment
```

Đã chạy thành công, exit 0. Thời gian từ `2026-12-12T07:25:14.681Z` đến `2026-12-12T07:25:27.436Z` (14:25:14–14:25:27 giờ Việt Nam).

HTTP thật: `/api/products` trên backend, `/` trên Web và `/` trên Admin đều trả **200**. Không dựa riêng vào cổng hoặc log startup để kết luận service hoạt động.

| Browser | User trên Web | Admin trên Admin | Kết quả |
| --- | --- | --- | --- |
| Chromium 160.0.8195.19 | Login API 200, role user; về `/`, link profile xuất hiện | Login API 200, role admin; heading EShop Admin xuất hiện | Đạt kiểm tra môi trường |
| Firefox 162.0 | Login API 200, role user; về `/`, link profile xuất hiện | Login API 200, role admin; heading EShop Admin xuất hiện | Đạt kiểm tra môi trường |
| WebKit 27.2 | Login API 200, role user; về `/`, link profile xuất hiện | Login API 200, role admin; heading EShop Admin xuất hiện | Đạt kiểm tra môi trường |

Tài khoản demo đã dùng theo SRS/seed: user `test@eshop.com` / `Test1234!`; admin `admin@eshop.com` / `Admin123!`. Mật khẩu `admin123` trong setup guide không được dùng. Không thử login sai hoặc kiểm tra lockout. Token, password trong response, localStorage/storage state không được ghi vào log kết quả. Browser context được đóng sau kiểm tra. Login backend có cập nhật counter theo source; không gọi thao tác hồ sơ, đơn hàng hoặc CRUD sản phẩm.

Log JSON thực tế local:
`tmp/setup/2026-12-12T07-25-14-681Z-b8d15634-7201-4766-a66e-a891aeeb61b5/environment.json`.

Đây là script hỗ trợ kiểm tra môi trường, ngoài `tests/`, không tính vào case nghiệp vụ hoặc số commit sửa test script của bài. Không tạo HTML report nghiệp vụ từ script này.

## 5. Cấu hình Playwright và cơ chế report

[playwright.config.js](../../playwright.config.js) dùng JavaScript, định nghĩa ba projects: `chromium`/Desktop Chrome, `firefox`/Desktop Firefox, `webkit`/Desktop Safari; mặc định headless, 1 worker, không retries, `forbidOnly: true`, timeout 30 giây, assertion timeout 5 giây. Base URL là Web `http://localhost:5173`; admin dùng URL riêng. Không có fixed sleep để chờ service/browser.

`tests/` hiện chỉ có `.gitkeep`. Quy ước cho **sau này**, khi test nghiệp vụ được cho phép: đặt file `*.spec.js` dưới `tests/FR-04/`, `tests/FR-10/`, `tests/FR-15/`. Chưa tạo các thư mục/case đó ở Phase 03.

Helper [scripts/run-feature.js](../../scripts/run-feature.js) nhận đúng feature/browser, chọn `testMatch` theo thư mục và project tương ứng. Sau khi đã có test được review và được phép thực thi, cú pháp là:

```powershell
npm.cmd run test:feature -- FR-04 chromium
npm.cmd run test:feature -- FR-04 firefox
npm.cmd run test:feature -- FR-04 webkit
```

Thay FR-04 bằng FR-10 hoặc FR-15 cho các feature còn lại; đủ 3 × 3 tổ hợp. Các lệnh trên là hướng dẫn dùng sau này, **chưa chạy nghiệp vụ**. Hiện helper từ chối khi chưa có `*.spec.js`, exit 2, ghi “Nothing executed; no report generated”. Đã xác minh nhánh này với FR-04/chromium, không tạo report rỗng để coi là kết quả.

Mỗi lượt mới tạo thời gian thực `new Date().toISOString()` và UUID ngẫu nhiên, đồng thời truyền context đó cho worker. Output:

```text
reports/<browser>/<feature>/<ISO-an-toan-cho-Windows>-<UUID>/index.html
test-results/<browser>/<feature>/<cung-run-ID>/
```

HTML Reporter native được cấu hình `open: never`, `outputFolder` riêng và title:

```text
Run by: 23120274 | Run started at: <ISO timestamp thuc te> | <feature> | <browser>
```

Timestamp là lúc bắt đầu invocation/config của **lượt thực tế**, không nhập tay hoặc lấy từ kết quả cũ; header mặc định của Playwright cũng hiển thị thời gian/duration của runner. Metadata có run ID và thời gian tương ứng. Helper tạo process mới, xóa context kế thừa của lượt trước và bỏ hai biến override `PLAYWRIGHT_HTML_TITLE`/`PLAYWRIGHT_HTML_OUTPUT_DIR` trong process con để giữ identity/đường dẫn. Run ID mới tránh ghi đè thư mục của lượt khác. Khi chạy CLI trực tiếp, không đặt hai biến override này vì Playwright cho phép chúng ghi đè cấu hình.

Nếu chạy CLI không qua helper, mặc định chọn tất cả projects/cases và report ở `reports/all-browsers/all-features/<run-ID>/`; đó là report gộp, không thay thế chín report feature-browser. Dùng helper cho kết quả từng feature/browser của bài.

Để mở một report đã có:

```powershell
.\node_modules\.bin\playwright.cmd show-report "reports\<browser>\<feature>\<run-ID>"
```

Thay placeholder bằng đường dẫn thật. `.gitignore` hiện cho phép track final HTML và assets trong `reports/`; `node_modules/`, `test-results/`, `tmp/`, credentials và authentication state tiếp tục bị loại. Không tạo artifact nghiệp vụ hoặc report trong `reports/` ở Phase 03; nơi này vẫn chỉ có ba `.gitkeep`.

Tham khảo đã đối chiếu: [Playwright HTML Reporter](https://playwright.dev/docs/test-reporters#html-reporter) cho `title`, `outputFolder`, `open`; [cài browser](https://playwright.dev/docs/browsers). Không thêm Allure, custom reporter, thư viện thời gian hoặc framework khác.

## 6. Xác minh runner, hiển thị report và đường dẫn

Đã chạy kiểm tra hạ tầng tạm bằng:

```powershell
.\node_modules\.bin\playwright.cmd test --config=tmp/setup/report-check.config.js
```

- `tmp/setup/report-check.spec.js` chỉ mở trang login Web/Admin và kiểm tra HTTP/form sẵn sàng; mỗi project chạy một lần, kết quả thật **3 passed (9.8s)**.
- Spec/config này ngoài `tests/` và bị ignore. **Không tính là test case FR-04/10/15, không tính vào commit test scripts, không tính là ba trong chín report nghiệp vụ.**
- Report native thật nằm tại `tmp/setup/report-check/2026-12-12T07-26-28-202Z-b416d2a9-b4fd-42c0-8b82-4db8b4302f46/index.html`, có nhãn `ENVIRONMENT CHECK ONLY - NOT BUSINESS RESULTS`.
- Dùng Chromium mở report qua HTTP local tạm, kiểm tra title hiện ra trên DOM (Document Object Model), chụp màn hình và xem lại. Xác minh lúc `2026-12-12T07:27:36.548Z`: nhìn thấy `Run by: 23120274` và `2026-12-12T07:26:28.202Z`. Không chỉ tìm chuỗi trong source HTML. Server report tạm đã đóng.
- Bằng chứng local: `tmp/setup/report-title.png`, `tmp/setup/report-title-verification.json`; công cụ tạm `tmp/setup/verify-report.js`.
- Kiểm tra cấu hình riêng cho cả chín feature/browser, mỗi tổ hợp hai invocation mới: chọn đúng project, đúng pattern thư mục, title có identity/ISO và **18 output path khác nhau**. Đây là kiểm tra cấu hình, không chạy 18 lượt test hoặc tạo 18 reports.
- `node --check` đạt cho config và hai script hỗ trợ. Default config có đủ ba projects. Không tạo các case trống hoặc kết quả nghiệp vụ giả.

## 7. Tính toàn vẹn source và Git

So sánh baseline 66 file SUT trước cài đặt với sau startup: **65 file code/tài liệu/manifest/lockfile không đổi**, chỉ `backend/database.sqlite` đổi theo runtime. `git -C eshop-sut diff --stat` chỉ nêu DB binary. Backend `node_modules/` hiện xuất hiện untracked trong Git riêng của SUT vì nó không có ignore tương ứng; không sửa ignore bên trong source và không add/commit thư mục này. HW04 vẫn ignore toàn bộ `eshop-sut/`.

File được tạo cho setup: `package.json`, `package-lock.json`, `playwright.config.js`, `scripts/run-feature.js`, `scripts/check-environment.js`, báo cáo này, audit/captures Phase 03 và review riêng. README cập nhật trạng thái setup. Hai skill và source code không đổi. Backup/log/spec/report kiểm tra tạm nằm trong các đường dẫn local bị ignore đã nêu, không thành test nghiệp vụ.

Không commit, push, tạo issue/bug report hoặc thực hiện thao tác FR-04/FR-10/FR-15. Báo cáo này là kết quả thực tế của setup, không phải chấp nhận chức năng SUT hay human review.

## 8. Vấn đề còn tồn tại và điểm dừng

- Backend vẫn reset DB khi startup; sau khi chạy hiện không còn order. Dữ liệu nghiệp vụ cho các phase sau chưa chuẩn bị và chưa được phép triển khai.
- Câu hỏi nghiệp vụ và khác biệt tĩnh trong Phase 02 còn nguyên; môi trường chạy được không xác nhận hoặc bác bỏ chúng. Không thiết kế case hoặc kết luận bug ở đây.
- Các cảnh báo `NO_COLOR`/`FORCE_COLOR` xuất hiện trong lượt kiểm tra runner, không làm lượt đó fail.
- Launcher sandbox mặc định vẫn lỗi `helper_unknown_error`; đã dùng launcher dự phòng cho lệnh setup được cho phép. Không đổi execution policy PowerShell.
- Backup, browser cache, dependencies, service logs và report hạ tầng là tài nguyên local; không có sẵn chỉ bằng cách clone public HW04. Máy khác cần cài từ lockfile/tải browser và chạy service theo hướng dẫn.
- Service đang chạy chỉ phục vụ review local tại thời điểm báo cáo; không có cơ chế tự khởi động backend để tránh reset ngoài ý muốn.

Dừng Phase 03 tại [review riêng](../reviews/phase-03-setup.md). [AI Audit](../audit/ai-audit.md#interaction-04) đã được hợp nhất trong Interaction 04 với bốn trường và không dùng bảng; vẫn phân biệt capture thiếu với transcript đầy đủ. Chưa được phép chuyển phase.
