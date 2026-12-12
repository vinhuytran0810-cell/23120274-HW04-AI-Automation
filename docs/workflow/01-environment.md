# Phase 02 – Kiểm tra môi trường EShop

Trạng thái: **PENDING_HUMAN_REVIEW**. Người dùng đã cho phép Phase 02 và chỉ định FR-04, FR-10, FR-15 trong tương tác này; chỉ dẫn Phase 01 cũ trong `AGENTS.md` không ngăn phạm vi vừa được cho phép. Không suy ra rằng toàn bộ Phase 01 đã được chấp nhận hoặc Phase 03 đã được cho phép.

Thời điểm quan sát gần cuối kiểm tra: `2026-12-12T14:07:22.3200451+07:00` (Asia/Saigon). Đây là thời gian kiểm tra môi trường, không phải thời gian chạy kiểm thử trình duyệt. SUT là System Under Test, hệ thống được kiểm thử; SRS là System Requirements Specification, đặc tả yêu cầu hệ thống.

## 1. Vị trí source và Git

- Source nằm tại `E:\KiemThu\HW04\eshop-sut`, gồm `backend/`, `frontend-web/`, `frontend-admin/`, `frontend-mobile/`.
- SRS nằm ngay trong [eshop-sut/README.md](../../eshop-sut/README.md), dòng 1–6 xác định đây là yêu cầu nghiệp vụ đúng; dòng 288 ghi phiên bản 2.0, cập nhật 2026-05-14.
- Git riêng của source: nhánh `main`, upstream `origin/main`, HEAD `85af3ba875c88283615e22cb108f13e2fccaf0e9`; `git -C eshop-sut status --porcelain=v1` không có thay đổi. Remote khai báo `https://github.com/ttbhanh/eshop-sut`; không fetch hoặc truy cập remote trong Phase 02.
- Git HW04: nhánh `master`, chưa có commit. `git ls-files --stage -- eshop-sut` không trả bản ghi; `git check-ignore -v eshop-sut` chỉ tới `.gitignore:30:eshop-sut/`. **Source chưa được Git HW04 theo dõi**, đồng thời có `.git` riêng. Không thêm source, đổi ignore, chuyển thành submodule, commit hoặc push.
- Không tìm thấy `AGENTS.md` bổ sung trong source khi kiểm kê có bao gồm file bị ignore. Không dựa vào `rg --files` mặc định vì nó bỏ qua toàn bộ `eshop-sut/`.

## 2. Công cụ và dependency

| Thành phần | Kết quả thực tế | Đánh giá giới hạn |
| --- | --- | --- |
| Node.js | `node --version` → `v24.11.1` | Thỏa các engine của các package chính đã kiểm tra trong lockfile; chưa xác minh cài đặt/build/runtime |
| npm | `npm.cmd --version` → `11.6.2` | Dùng launcher `.cmd`; lần kiểm tra Phase 01 cho thấy PowerShell chặn `npm.ps1`; không đổi execution policy |
| Git | `git --version` → `git version 2.51.2.windows.1` | Đã dùng truy vấn chỉ đọc |
| Manifest/lockfile | Có `package.json`, `package-lock.json` riêng cho cả bốn thành phần SUT | Không có manifest hoặc `node_modules` ở gốc HW04 |
| Dependency đã cài | Không có `node_modules` ở backend, web, admin, mobile | Chưa cài; dependency toàn cục không chứng minh dependency của dự án đã sẵn sàng |
| Playwright | Không có khai báo/cài đặt Playwright trong workspace đã kiểm kê | Không cài, không tạo config, không kiểm tra browser bằng test runner |
| SQLite | Có `backend/database.sqlite`; đọc được bằng Python `sqlite3` ở `mode=ro`; `PRAGMA quick_check` trả `ok` | Không chứng minh ứng dụng Node có thể mở DB trước khi cài native dependency |

Nguồn dependency: [backend/package.json](../../eshop-sut/backend/package.json), dòng 13–19; [frontend-web/package.json](../../eshop-sut/frontend-web/package.json), dòng 6–31; [frontend-admin/package.json](../../eshop-sut/frontend-admin/package.json), dòng 6–31.

| Thành phần | Các package được khai báo |
| --- | --- |
| Backend | `body-parser ^2.2.2`, `cors ^2.8.6`, `express ^5.2.1`, `jsonwebtoken ^9.0.3`, `sqlite3 ^6.0.1` |
| Web và Admin | React/React DOM `^19.2.6`; Vite `^8.0.12`, plugin React `^6.0.1`, Axios `^1.16.1`, React Router DOM `^7.15.0`; Tailwind/PostCSS/Autoprefixer và ESLint theo manifest |

Axios, React Router và Tailwind nằm trong `devDependencies`; môi trường chạy bằng Vite cần cài cả phần này, không chỉ production dependencies. Backend không có npm script `start`; manifest chỉ có script `test` mẫu báo lỗi, không phải bộ test để chạy.

Hướng dẫn ghi Node >=18 tại [setup_guide.md](../../eshop-sut/setup_guide.md), dòng 6, nhưng lockfile hiện tại đòi cao hơn ở một số package:

- `sqlite3 6.0.1`: Node `>=20.17.0` ([backend/package-lock.json](../../eshop-sut/backend/package-lock.json), block bắt đầu dòng 1424).
- `vite 8.0.12` và `@vitejs/plugin-react 6.0.1`: Node `^20.19.0 || >=22.12.0` ([web lockfile](../../eshop-sut/frontend-web/package-lock.json), block dòng 3533 và 945; admin tương ứng).
- `eslint 10.3.0`: Node `^20.19.0 || ^22.13.0 || >=24` (web lockfile, block dòng 1533).

Đây là thông tin từ các file local, không phải tuyên bố về phiên bản mới nhất. Chưa cài dependency nên khả năng tải/build native SQLite trên máy này chưa được xác minh; nếu sau này thiếu binary phù hợp có thể cần công cụ build, chưa kết luận máy đang thiếu chúng.

## 3. Các thành phần cần chạy cho phạm vi Web

| Thành phần | Vai trò trong ba feature | Địa chỉ/cấu hình |
| --- | --- | --- |
| Backend API (Application Programming Interface) | Xác thực, hồ sơ, sản phẩm/danh mục và chuyển trạng thái đơn | `http://localhost:3000`; cố định tại [server.js](../../eshop-sut/backend/server.js), dòng 7–12, 570–572 |
| Frontend Web | FR-04 và phần người dùng của FR-10; `/login`, `/profile` | `http://localhost:5173` theo SRS dòng 17; Vite web không khóa cổng ([vite.config.js](../../eshop-sut/frontend-web/vite.config.js), dòng 1–7), cần kiểm tra URL thực tế khi chạy |
| Frontend Admin | Phần admin của FR-10 và FR-15 | `http://localhost:5174`; `port: 5174`, `strictPort: true` ([admin vite.config.js](../../eshop-sut/frontend-admin/vite.config.js), dòng 7–10) |
| SQLite file | Lưu dữ liệu backend | Cùng backend, không cần server MySQL/PostgreSQL hay container DB riêng |
| Frontend Mobile | Không cần cho phạm vi Web được yêu cầu | Không chạy Expo/thiết bị di động |

Quan sát TCP qua `Get-NetTCPConnection -State Listen`: không có listener tại 3000, 5173, 5174. Có hai tiến trình tên `node`, nhưng không có bằng chứng chúng là EShop; không dừng chúng. Không gửi HTTP request, đăng nhập, mở browser hoặc khởi động service. Không có kết quả health check ứng dụng.

## 4. Hướng dẫn khởi chạy đã đọc – chưa thực hiện

Theo [setup_guide.md](../../eshop-sut/setup_guide.md): backend cần cài package (dòng 23), khởi tạo DB (dòng 27), chạy `node server.js` (dòng 31); web và admin dùng `npm run dev` sau khi cài dependencies (dòng 49–53, 97–101). Cần ba terminal/process riêng cho backend, web, admin trong phạm vi này.

**Điểm cần xử lý trước lần khởi chạy được cho phép sau này:**

- [database.js](../../eshop-sut/backend/database.js), dòng 13–20 xóa sáu bảng; dòng 117 gọi `initDatabase()` vô điều kiện. [server.js](../../eshop-sut/backend/server.js), dòng 4 `require('./database')`, nên chỉ chạy server cũng sẽ thực thi phần reset/seed. Điều này khác cách hiểu “chỉ seed lần đầu” trong hướng dẫn. Dữ liệu đang có không bảo đảm còn sau khi restart.
- [run_servers.sh](../../eshop-sut/run_servers.sh), dòng 2 có `killall node`, dòng 3–5 dùng đường dẫn tuyệt đối macOS của tác giả; không phù hợp workspace Windows và có thể tác động process khác. Không chạy file này.
- Không có `.env*` ở bốn thư mục thành phần trong lần kiểm tra. Source backend/web/admin được đọc không nạp `dotenv`, `process.env` hoặc `import.meta.env` cho cấu hình kết nối. Không tự tạo `.env` giả định.
- Backend có khóa ký JWT (JSON Web Token) viết trực tiếp trong source, dòng 9; không chép giá trị khóa vào báo cáo. Web hardcode API `http://localhost:3000`; admin hardcode base API ở `App.jsx:4`.
- Tài khoản user dùng `localStorage` key `token` ([AuthContext.jsx](../../eshop-sut/frontend-web/src/context/AuthContext.jsx), dòng 8, 26–40), admin dùng key `adminToken` ([admin App.jsx](../../eshop-sut/frontend-admin/src/App.jsx), dòng 7, 61–70). Hai frontend khác origin/cổng, cần phiên riêng; trạng thái xác thực không phải dữ liệu để đưa lên Git.
- Ảnh seed dùng `https://placehold.co` (`database.js:98–102`); hiển thị ảnh có phụ thuộc mạng ngoài. Không có bằng chứng cần dịch vụ email, Redis hoặc mobile để chạy ba feature Web này.

## 5. Database và tài khoản hiện có

Chỉ đọc SQLite bằng URI `mode=ro`, không import `database.js` hay `server.js`, không thực thi file `backend/test_profile.js` có sẵn trong source.

| Dữ liệu | Quan sát hiện tại |
| --- | --- |
| Bảng | `users`, `categories`, `products`, `orders`, `coupons`, `coupon_usage`, `sqlite_sequence` |
| Số dòng chính | 2 users, 3 categories, 5 products, 3 orders |
| Category | ID 1: Điện thoại; ID 2: Laptop; ID 3: Phụ kiện |
| Đơn hàng | ID 1: `delivered`; ID 2 và 3: `pending`; đều thuộc user ID 2. Chưa có `confirmed`, `shipping`, `canceled` trong bản DB được quan sát |
| Tài khoản demo theo SRS/seed | Admin `admin@eshop.com` / `Admin123!`; user `test@eshop.com` / `Test1234!` |
| Xác minh tài khoản ở DB | Cả hai email tồn tại với role `admin`/`user`; mật khẩu khớp các giá trị demo đã công bố trong SRS/seed; `login_attempts = 0`, `locked_until = NULL` |

Nguồn tài khoản: SRS dòng 21–24; `database.js:90–94`. Đây là thông tin demo có sẵn trong source, không phải tài khoản mới tạo. Chưa xác minh đăng nhập thực tế hoặc lưu token.

Hướng dẫn cài đặt dòng 105 ghi mật khẩu admin `admin123`, **khác** SRS, seed và DB hiện tại. Không dùng mâu thuẫn tài liệu này để kết luận lỗi đăng nhập. Lấy SRS/seed làm tham chiếu hiện có và cần xác minh khi được phép chạy.

Schema source: `database.js:50–81`; điện thoại dạng TEXT, giá INTEGER, trạng thái TEXT, `category_id` INTEGER. Không khai báo CHECK cho giá/trạng thái hoặc foreign key danh mục trong các CREATE TABLE này. Seed không chèn đơn hàng (`database.js:83–117`), nên ba đơn hiện có không được coi là seed tái tạo được sau khi reset.

## 6. Phần có sẵn, phần thiếu và giới hạn

**Có sẵn:** source + SRS local, hướng dẫn và API specification, lockfile, Node/npm/Git, SQLite đọc được, hai tài khoản demo và dữ liệu danh mục/sản phẩm/đơn hiện tại.

**Thiếu/chưa sẵn sàng:** dependencies cục bộ; backend/web/admin đang phục vụ; bộ browser/Playwright cho giai đoạn chạy sau; quy trình giữ/reset dữ liệu đã được review; dữ liệu các trạng thái đơn còn thiếu và user khác để xem xét ràng buộc sở hữu ở giai đoạn tiếp theo. Không tạo dữ liệu hoặc thiết kế test case trong Phase 02.

**Chưa có đầu vào:** file test case HW02 và bằng chứng pool mapping. Ba feature đã do người dùng chỉ định, không cần tự chọn; việc đối chiếu ý định case HW02 vẫn chưa làm được. PDF bài tập vẫn có ở `docs/input/`, nhưng nội dung chưa được trích đọc trong Phase 02; SRS ba feature hiện đã đọc được từ README source, không còn là đầu vào thiếu.

Một lần đọc SQLite bị lỗi encoding khi in tên category tiếng Việt ra stdout mặc định CP1252; đã đọc lại với JSON escape và hoàn thành truy vấn chỉ đọc. Không diễn giải lỗi hiển thị này thành lỗi DB. Launcher shell mặc định bị lỗi setup sandbox; các kiểm tra thực hiện qua launcher dự phòng được cho phép.

Kết luận: đủ dữ liệu cho phân tích tĩnh, **chưa xác nhận môi trường chạy sẵn sàng**. Chưa cài package, khởi chạy/reset DB, chạy browser/test, sửa source, commit hoặc push. Xem [phân tích SUT](02-sut-analysis.md) và [review Phase 02](../reviews/phase-02-analysis.md). Dừng để người dùng review.
