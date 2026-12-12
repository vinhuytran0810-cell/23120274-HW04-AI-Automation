# Phase 02 – Phân tích SUT: FR-04, FR-10, FR-15

Trạng thái: **PENDING_HUMAN_REVIEW**. Phạm vi là phân tích tĩnh, không thiết kế test case, không tạo dataset hay automation script. UI là User Interface, giao diện người dùng; CRUD là Create, Read, Update, Delete (thêm, xem, sửa, xóa).

## 1. Nguồn và cách đọc kết quả

- SRS: [eshop-sut/README.md](../../eshop-sut/README.md), dòng 1–6 xác định là đặc tả nghiệp vụ đúng; phiên bản 2.0, 2026-05-14 tại dòng 288.
- Implementation: source local ở commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`, Git SUT sạch tại thời điểm kiểm tra. Mọi số dòng dưới đây thuộc bản này. Đường dẫn tương đối bắt đầu từ root HW04 nếu viết dưới dạng inline code.
- [api_specification.md](../../eshop-sut/api_specification.md) là tài liệu giao tiếp API bổ trợ, không thay thế ràng buộc SRS. [Báo cáo môi trường](01-environment.md) ghi trạng thái DB và điều kiện chạy.
- **SRS** là yêu cầu cần đối chiếu; **Code** là luồng đọc được; **Chênh lệch tĩnh** là dấu hiệu cần xác minh, chưa phải bug được tái hiện. Chưa mở UI hoặc xác nhận DOM (Document Object Model) thực tế. Selector dưới đây chỉ là ứng viên từ JSX, chưa được kiểm tra độ duy nhất/khả dụng trên browser.
- Source SUT đang bị HW04 ignore; link file local vẫn kiểm chứng được trong workspace, nhưng có thể không tồn tại trong bản public HW04. Khi review có thể dùng bản SUT đúng commit nêu trên. Không thay đổi cách quản lý source trong Phase 02.

## 2. FR-04 – Personal Profile Management

### Yêu cầu SRS và dữ liệu

Theo `eshop-sut/README.md:62–67`:

- Người đã đăng nhập được cập nhật họ tên, điện thoại, địa chỉ giao hàng mặc định.
- Điện thoại bắt đầu bằng `0`, dài 10–11 chữ số.
- Email không được thay đổi qua giao diện.
- Chỉ cập nhật hồ sơ của chính mình; không tự đổi `role`. SEC-06 nhắc lại điều cấm cập nhật role từ client tại dòng 283.

SRS không nêu rõ điện thoại có bắt buộc hay được để trống, giới hạn tên/địa chỉ, cách trim khoảng trắng hoặc thông báo thành công cụ thể. Không tự bổ sung các ràng buộc này. Regex diễn đạt yêu cầu điện thoại là `^0[0-9]{9,10}$` khi xét một giá trị điện thoại hợp lệ; đây không phải quy định trường bắt buộc.

### Trang, thao tác và luồng code

| Thành phần | Hành vi đọc được và vị trí |
| --- | --- |
| Điều hướng | `/login`, `/profile` tại [web App.jsx](../../eshop-sut/frontend-web/src/App.jsx), dòng 50–58; link profile nằm ở dòng 26–28 |
| Xác thực | [AuthContext.jsx](../../eshop-sut/frontend-web/src/context/AuthContext.jsx), dòng 8–24 lấy token từ localStorage rồi GET `/api/users/me`; dòng 26–34 POST login và lưu user/token |
| Chặn UI khi chưa đăng nhập | [Profile.jsx](../../eshop-sut/frontend-web/src/pages/Profile.jsx), dòng 108 hiện “Vui lòng đăng nhập”; không thấy redirect tự động trong đoạn này |
| Nạp form | `Profile.jsx:7–11,31–38` dùng user trong context cho tên, phone và shipping address |
| Submit | `Profile.jsx:40–64`: kiểm tra regex, PUT `/api/users/me` với `{name, phone, shipping_address}` và Bearer token; dùng native alert báo kết quả |
| Backend | [server.js](../../eshop-sut/backend/server.js), dòng 100–110 xác minh token; 112–135 GET/PUT hồ sơ, điều kiện `WHERE id = req.user.id` |
| Email/name | `Profile.jsx:116–134`: email input disabled; name có HTML `required`; không thấy input role |
| Lưu dữ liệu | [database.js](../../eshop-sut/backend/database.js), dòng 50–61: `name`, `shipping_address`, `phone` là TEXT; không khai báo ràng buộc nội dung cho chúng |

Sau PUT thành công, handler chỉ alert, không cập nhật user context hoặc GET lại hồ sơ (`Profile.jsx:49–60`). Header và lần quay lại form có khả năng còn dùng user cũ; cần kiểm chứng runtime, không suy ra persistence thất bại. `AuthContext.jsx:10–24` nạp user theo thay đổi token, không theo cập nhật hồ sơ.

### Thành phần và selector ứng viên

| Thành phần | Selector/đặc điểm có thể dùng | Nguồn và giới hạn |
| --- | --- | --- |
| Link hồ sơ | `a[href="/profile"]` | `web App.jsx:26`; tên hiển thị phụ thuộc tên user nên href ổn định hơn |
| Khối hồ sơ | Heading “Hồ sơ của bạn” | `Profile.jsx:113`, thẻ h2; dùng để định vị vùng liên quan |
| Email | `input[disabled]` trong form hồ sơ | `Profile.jsx:119–124`; chỉ ứng viên trong vùng form, không chọn toàn trang |
| Họ tên | `input[required]` trong form hồ sơ | `Profile.jsx:127–134`; chưa có id/name/test ID để dùng locator trực tiếp tốt hơn |
| Điện thoại | Placeholder chính xác `VD: 0912345678` | `Profile.jsx:138–144` |
| Địa chỉ | Placeholder chính xác `Nhập địa chỉ của bạn` | `Profile.jsx:150–155` |
| Submit | Role button, tên chính xác “Cập nhật” | `Profile.jsx:157–162` |
| Phản hồi | Native JavaScript alert | `Profile.jsx:43–45,60–62`; không phải toast hay element DOM |

Các `<label>` tại dòng 116–149 là sibling của input, không có `htmlFor`, input không có `id`/`aria-label`; vì thế không mặc định `getByLabel` hoạt động. Không thấy `data-testid` trong phần source này. Không sửa source để thêm selector trong Phase 02.

### Điều kiện tiên quyết/dữ liệu cần chuẩn bị sau này

Cần backend/web hoạt động, user hợp lệ với token, dữ liệu hồ sơ gốc để phục hồi, và xác nhận cách reset an toàn. Đối chiếu sở hữu cần user khác; DB đang có một regular user và một admin, chưa tạo tài khoản nào. Cần làm rõ quyền đưa kiểm tra API/role ngoài luồng UI thông thường vào giai đoạn sau; form không gửi role và không cung cấp chọn user ID.

### Đối chiếu tĩnh

| SRS | Code hiện tại | Nhận định có giới hạn |
| --- | --- | --- |
| Phone bắt đầu `0`, 10–11 chữ số (`README:65`) | `Profile.jsx:43` dùng `^[1-9][0-9]{8,9}$`, alert ghi 9–10 chữ số | Điều kiện trong source khác yêu cầu; chưa xác nhận kết quả trên browser |
| Không tự đổi role (`README:67,283`) | `server.js:119,124–126` lấy `role` từ body và thêm vào UPDATE nếu truthy | Có đường code nhận role; UI hiện không gửi field này. Chưa gửi request để xác minh tác động |
| Chỉ hồ sơ chính mình | `server.js:128–129` dùng ID token, không dùng ID body | Phù hợp ở mức truy vấn đã đọc; chưa chứng minh đầy đủ bằng runtime |
| Email không đổi qua UI | `Profile.jsx:121–122` disabled; body submit không có email | Phù hợp tĩnh với phạm vi UI; không suy diễn mọi đường cập nhật email đều an toàn |
| Điện thoại hợp lệ | `server.js:118–135` không có kiểm tra định dạng; schema `database.js:50–61` không có CHECK | Thiếu lớp kiểm tra tương ứng trong đường backend được đọc; chưa xác nhận dữ liệu sai thực sự lưu được |

## 3. FR-10 – Order State Machine

### Yêu cầu SRS và điểm chưa rõ

Theo `README.md:141–162`, có năm trạng thái: `pending`, `confirmed`, `shipping`, `delivered`, `canceled`. Sơ đồ yêu cầu:

| Chuyển trạng thái ghi trong sơ đồ SRS | Vai trò |
| --- | --- |
| `pending → confirmed` | Admin xác nhận |
| `confirmed → shipping` | Admin giao hàng |
| `shipping → delivered` | Admin hoàn tất |
| `pending → canceled` | User/Admin hủy |
| `confirmed → canceled` | User/Admin hủy |

`delivered` và `canceled` là trạng thái kết thúc, không chuyển tiếp. Chuyển không hợp lệ phải trả lỗi phù hợp. FR-11 (`README:164–168`) bổ trợ việc xem đơn của chính mình; FR-12 (`174–179`) yêu cầu JWT hợp lệ và role admin cho API admin; FR-18 (`218–222`) yêu cầu admin theo đúng state machine.

**UNRESOLVED:** dòng 161 nói khi shipping user không được tự hủy, “chỉ Admin mới có thể thao tác”. Sơ đồ không có cạnh `shipping → canceled`; chưa rõ câu này có cho admin hủy shipping hay chỉ nói admin mới được chuyển shipping sang delivered. FR-20 dòng 236 nhắc việc hủy chỉ khi pending/confirmed nhưng nằm trong phần mobile. Không tự thêm cạnh admin hủy shipping hoặc quyết định expected result cho cạnh chưa rõ. `api_specification.md:145–147` ghi “chỉ ... khi đơn hàng chưa giao”, rộng/mơ hồ hơn SRS; không dùng để bỏ ràng buộc cấm user hủy shipping.

### Trang và đường đi trong source

| Phần | Vị trí và hành vi tĩnh |
| --- | --- |
| Tạo đơn làm tiền đề | `server.js:297–309` checkout chèn status `pending`; không thao tác endpoint này trong Phase 02 |
| Lịch sử user | `/profile`, `Profile.jsx:14–28` GET `/api/orders/my-orders`; `server.js:311–319` lọc `user_id` bằng token |
| Hủy đơn user | `Profile.jsx:66–80` PUT `/api/orders/:id/cancel`, alert rồi tải lại đơn; `server.js:321–342` tìm đơn theo cả ID và user ID, 404 nếu không có, chặn delivered/canceled, cập nhật canceled |
| Nút hủy user | `Profile.jsx:199–207` hiện với mọi status khác delivered và canceled, gồm shipping |
| Admin | Gốc `http://localhost:5174/`, tab state nội bộ `orders`; không có route `/orders` trong admin App.jsx. Menu `App.jsx:251–255`, bảng `777–875` |
| Nạp/cập nhật admin | [admin App.jsx](../../eshop-sut/frontend-admin/src/App.jsx), dòng 41–59 nạp data, 85–93 PUT `/api/admin/orders/:id/status` rồi fetch lại |
| Middleware admin thực tế | `server.js:510,525` chỉ dùng `authenticateToken`; middleware `100–110` xác minh chữ ký token, không kiểm tra `role === 'admin'` |
| Luật chuyển admin | `server.js:537–548` có năm cạnh trong sơ đồ; dòng 550–551 thêm canceled → delivered; 553–556 trả 400 khi sai, 532 trả 404 nếu không có đơn |

Tên trạng thái tiếng Việt ở `Profile.jsx:97–105` và `admin App.jsx:162–170`: Chờ xác nhận, Đã xác nhận, Đang giao, Đã giao, Đã hủy. Status DB là TEXT với default pending (`database.js:74–81`), không có enum/CHECK trong schema này. Không tự quy định ràng buộc ID/tổng tiền ngoài SRS.

### Thành phần và selector ứng viên

| Thành phần | Ứng viên | Nguồn/giới hạn |
| --- | --- | --- |
| Lịch sử user | Heading “Lịch sử đơn hàng”, bảng có header Mã ĐH/Trạng thái | `Profile.jsx:167–179` |
| Dòng user | Role cell có nội dung chính xác `#<ID đơn thực tế>`, lấy dòng chứa cell đó | `Profile.jsx:183–195`; tránh nhầm `#1` với `#10` |
| Nút user | Role button, tên chính xác “Hủy đơn”, giới hạn trong dòng | `Profile.jsx:199–207`; nhiều dòng có cùng nút |
| Menu admin | Phần tử `li` có text chính xác “Đơn hàng” | `admin App.jsx:251–255`; không phải ARIA tab hoặc link |
| Bảng admin | Heading “Quản lý Đơn hàng”; row/cell `#<ID>` | `admin App.jsx:779–794` |
| Hành động admin | Button “Xác nhận”, “Hủy”, “Giao hàng”, “Hoàn thành”, “Đánh dấu Đã giao” theo dòng | `admin App.jsx:814–868`; điều kiện hiển thị phụ thuộc status |
| Status | Text tiếng Việt trong span ở dòng đã chọn | `Profile.jsx:191–196`, `admin App.jsx:805–810`; màu CSS chỉ là thông tin phụ |

Các key React `key={o.id}` không tạo attribute DOM để chọn. Chưa xác minh quyền truy cập, hiệu ứng tải lại, độ duy nhất của selector hoặc dialog trên browser.

### Điều kiện tiên quyết và dữ liệu

Cần backend, web, admin; hai phiên đăng nhập user/admin; đơn có ID/owner/status biết trước; dữ liệu đủ năm trạng thái và đơn của user khác khi xem ràng buộc sở hữu. DB hiện có hai pending và một delivered, đều owner 2; thiếu confirmed/shipping/canceled. Cần cơ chế chuẩn bị/phục hồi riêng được review ở giai đoạn sau. Backend restart reset DB và seed không tạo đơn, nên không dựa vào ba đơn hiện tại như dữ liệu bền vững. Chưa tạo fixture, đơn hoặc test case.

### Đối chiếu tĩnh

| Yêu cầu | Điểm khác/điểm tương ứng trong source | Giới hạn kết luận |
| --- | --- | --- |
| User không tự hủy shipping (`README:161`) | `Profile.jsx:200` vẫn hiện nút; `server.js:329` chỉ chặn hai trạng thái kết thúc | Đường UI/backend có dấu hiệu trái SRS, cần kiểm chứng runtime |
| Canceled là final (`README:160`) | `server.js:550–551` chấp nhận canceled → delivered; `admin App.jsx:862–868` có nút tương ứng | Chênh lệch tĩnh rõ; chưa thực thi chuyển trạng thái |
| API admin yêu cầu role (`README:176–179`) | Endpoint orders chỉ xác minh token; `admin App.jsx:65` có kiểm tra role ở lúc login UI | Kiểm tra UI không thay cho phân quyền backend; chưa gửi request bằng user token |
| Invalid transition phải lỗi | `server.js:553–556` có lỗi 400 và thông báo nêu hai status | Hiện hữu trong code; chưa xác nhận response thực tế |
| Chỉ thao tác đơn chính mình ở nhánh user | `server.js:323–324` lọc owner trước cập nhật | Phù hợp tĩnh trong nhánh cancel đã đọc |

Địa chỉ admin dùng `dangerouslySetInnerHTML` (`admin App.jsx:799–804`), khác FR-18 dòng 222 về hiển thị an toàn. Đây là quan sát bổ trợ ngay trên bảng đơn, chưa thử nội dung HTML hoặc kết luận lỗ hổng đã khai thác.

## 4. FR-15 – Product Management CRUD

### Yêu cầu SRS và ràng buộc

`README.md:191–198`: admin được thêm/xem/sửa/xóa; tên bắt buộc, tối đa 255 ký tự; giá bắt buộc và là số dương >0; danh mục bắt buộc, thuộc danh sách có sẵn; sửa một sản phẩm chỉ thay đổi sản phẩm đó. FR-12 dòng 174–179 yêu cầu xác thực + role admin cho API ghi sản phẩm.

Chưa có quy định rõ về tên trùng/trim, giá thập phân/làm tròn/giá tối đa, độ dài mô tả, URL ảnh hợp lệ, hành vi xóa sản phẩm được đơn hàng tham chiếu, hoặc dialog xác nhận xóa sản phẩm. Không áp dụng yêu cầu dialog xóa item giỏ hàng sang FR-15 khi SRS không nói vậy.

### Trang và implementation

| Thành phần | Hành vi code và vị trí |
| --- | --- |
| Trang quản lý | Admin tại `/`, menu `li` “Sản phẩm” (`admin App.jsx:239–244`) đặt `activeTab = products`; nội dung tại `337–609` |
| Read | `admin App.jsx:47–50` GET `/api/products`, `/api/categories`; bảng `567–608` hiển thị ảnh/tên/giá, nút Sửa/Xóa |
| Create | `admin App.jsx:95–102` state form khởi tạo category 1; handler `105–131`, nhánh `116–118` POST `/api/products`, sau đó fetch data |
| Edit | `admin App.jsx:592–596` đặt form bằng sản phẩm; `108–115` PUT theo ID, sau đó map toàn bộ products để gán cùng `name` trong state UI, không GET lại ở nhánh này |
| Delete | `admin App.jsx:133–140`, `598–602` DELETE theo ID, rồi fetch data; handler không gọi confirm |
| Form | `admin App.jsx:483–566`: name required, không có maxLength; giá input type number không có required/min; category select từ categories nhưng không có required, không có option rỗng |
| Backend read/write | `server.js:141–196`: public GET list/detail; POST/PUT/DELETE không gắn authenticateToken, không có kiểm tra name length/price/category trong handler |
| Update SQL | `server.js:182–183` có `WHERE id = ?`; chỉ bản ghi ID tương ứng được nhắm tới ở câu SQL này, khác cách đổi state UI hàng loạt |
| Schema | `database.js:64–71`: TEXT name, INTEGER price/category_id; không có NOT NULL/CHECK/FK danh mục trong định nghĩa này |

`GET /api/products/:id` trả `{}` với status 200 nếu không tìm thấy và đổi giá thành string khi ID chẵn (`server.js:159–164`). Đây là hành vi code hỗ trợ đọc chi tiết, không coi là yêu cầu SRS về kiểu giá hoặc status lỗi. Bảng admin hiện dùng GET list. CSV import là feature riêng FR-16 nằm trên cùng màn hình; không phân tích hay thực thi import trong phạm vi này.

### Thành phần và selector ứng viên

| Thành phần | Ứng viên | Nguồn/giới hạn |
| --- | --- | --- |
| Menu | `li` text chính xác “Sản phẩm” | `admin App.jsx:239–244`; không giả định role tab |
| Khối quản lý | Heading “Quản lý Sản phẩm” | Dòng 339; tách khỏi vùng import cùng trang |
| Form CRUD | Form chứa button “Lưu sản phẩm” | Dòng 483–566; không dùng toàn trang vì có input của CSV |
| Tên/giá/ảnh/mô tả | Placeholder chính xác “Tên sản phẩm”, “Giá tiền”, “URL Ảnh”, “Mô tả” | Dòng 491–527 |
| Danh mục | Role combobox hoặc `select` trong form CRUD; option text/ID danh mục | Dòng 528–543; không có accessible name/label trên select |
| Lưu/hủy sửa | Button “Lưu sản phẩm”, “Hủy sửa” | Dòng 545–564; nút hủy chỉ hiện khi có ID |
| Bảng | Row có cell tên sản phẩm, rồi button chính xác “Sửa”/“Xóa” trong row | Dòng 567–608; tên có thể trùng vì SRS không cấm, chưa có DOM ID sản phẩm, không giả định tên luôn duy nhất |
| Phản hồi edit/error | Native alert; cập nhật bảng qua React state | Dòng 115,128–129; không nhầm dialog native với DOM message |

Không thấy test ID, id/name field hoặc label liên kết trong form CRUD; không mặc định `getByLabel` dùng được. Chưa đề nghị thay đổi source; ứng viên selector cần xác minh khi được phép mở UI ở giai đoạn sau.

### Điều kiện tiên quyết và dữ liệu

Cần backend/admin, phiên admin hợp lệ, danh mục tồn tại, sản phẩm có ID biết trước để xem/sửa/xóa, và các sản phẩm khác để quan sát tính cô lập cập nhật. DB đang có ba danh mục và năm sản phẩm. Dữ liệu cho thao tác ghi phải tách khỏi dữ liệu tham chiếu, có cách phục hồi sau khi được cho phép; chưa chuẩn bị dataset hay thiết kế case. API không bảo vệ trong implementation không làm mất yêu cầu phải kiểm thử nghiệp vụ dưới role đúng theo SRS.

### Đối chiếu tĩnh

| SRS | Code hiện tại | Nhận định có giới hạn |
| --- | --- | --- |
| Name bắt buộc, <=255 | UI chỉ required (`App.jsx:491–499`); handler backend/schema không ràng buộc tương ứng | Thiếu maxLength và kiểm tra backend trong đoạn đọc; chưa thử lưu |
| Price bắt buộc, >0 | UI type number nhưng thiếu required/min (`500–508`); backend truyền thẳng price vào SQL | Chưa thấy enforcement; không kết luận mọi giá trị đều được browser/SQLite nhận |
| Category bắt buộc từ danh sách | UI select có options từ categories nhưng mặc định 1, không required; backend không tra cứu danh mục, schema không FK | Có danh sách UI, thiếu kiểm tra độc lập trong backend; chưa gửi category không tồn tại |
| Sửa chỉ sản phẩm được chọn | SQL `server.js:182–183` lọc ID; UI `App.jsx:110–114` gán tên mới cho mọi row trong state | Phải phân biệt lỗi hiển thị tiềm năng với thay đổi DB; không tuyên bố DB cập nhật tất cả sản phẩm |
| Ghi sản phẩm chỉ admin | Route `server.js:167,179,191` không middleware xác thực/role | Chênh lệch tĩnh với FR-12; chưa gọi API trái quyền |

## 5. Câu hỏi cần review và trạng thái kết thúc

1. Làm rõ quyền admin hủy đơn shipping theo câu chữ SRS so với sơ đồ; không tự chọn oracle cho điểm này.
2. Làm rõ các ràng buộc chưa ghi: phone rỗng, tên/địa chỉ profile, giá thập phân, tên sản phẩm trùng, ý nghĩa lỗi/thông báo khi ID không tồn tại. Chỉ cần quyết định trước phần thiết kế phụ thuộc chúng, không tự thêm quy tắc.
3. Cần file HW02 gốc để đối chiếu ý định case và pool mapping; người dùng đã chọn FR-04/10/15, báo cáo không chọn thay.
4. Cần review việc backend reset DB khi startup và cách chuẩn bị dữ liệu được phép ở giai đoạn sau. Không dựa vào order hiện có sau restart.
5. Các khác biệt tĩnh chưa phải bug đã xác minh. Cần môi trường thực, kiểm tra hành vi và bằng chứng trước kết luận/issue; không tạo GitHub Issue trong Phase 02.

Đã áp dụng hai skill trong phạm vi đọc yêu cầu/source và ghi audit. Chưa thiết kế test cases, cài dependencies/Playwright, viết scripts, mở browser, chạy SUT, sửa source, commit/push hoặc chuyển sang phase tiếp theo. Xem [review riêng](../reviews/phase-02-analysis.md) và [AI Audit hợp nhất](../audit/ai-audit.md#interaction-03).
