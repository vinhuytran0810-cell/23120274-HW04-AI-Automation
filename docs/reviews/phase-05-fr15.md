# Human Review – FR-15

Trạng thái hiện tại: **ACCEPTED**, đúng bảy quyết định người dùng xác nhận; không tự mở rộng acceptance sang FR-10 hoặc phần khác của bài.

Reviewer: **người dùng trong phiên hiện tại**; chưa cung cấp họ tên, không tự suy ra từ GitHub account. Thời điểm ghi nhận theo đồng hồ: `2026-12-13T00:37:32.486065+07:00` (UTC+7); không khẳng định là timestamp gốc của tin nhắn. Nguồn quyết định: [prompt nguyên văn trong Interaction 14](../audit/ai-audit.md#interaction-14).

## Các quyết định Human Review nguyên văn

- Chấp nhận 17 test cases, JSON test data và Expected Result.
- Chấp nhận các chỉnh sửa automation sau review.
- Chấp nhận kết quả chính thức 51 lượt thực thi, gồm 27 Pass, 24 Fail, 0 Skip.
- Chấp nhận FR15-BUG-001, FR15-BUG-002 và FR15-BUG-003 với severity Major.
- Chấp nhận screenshot evidence đã được bổ sung sau Human Review.
- Chấp nhận giới hạn kiểm thử category rỗng/nonexistent qua UI của FR15-013.
- Chấp nhận ba HTML reports chính thức sau khi kiểm tra MSSV và ISO timestamp.

## Phạm vi revision được chấp nhận

17 case trong JSON hiện tại, ba specs/fixture/Page Object và diff sau review; 51 lượt chính thức (27 Pass/24 Fail/0 Skip) từ ba reports17 case; evidence bổ sung18 ảnh BUG001/002 và8 ảnh A/B ngắn BUG003 cùng observations đã được người dùng review. Các lượt chạy đầu và bổ sung evidence giữ riêng, không cộng vào51. Không sửa artifacts này trong tác vụ hoàn tất. [Workflow và reports](../workflow/05-fr15.md), [kết quả cố định](../workflow/05-fr15-results.json).

## GitHub và trạng thái bug

- [FR15-BUG-001](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/2): **REPRODUCED, REPORTED, OPEN – NOT FIXED**, severity **Major** được human chấp nhận; 6/6 ảnh liên kết khớp SHA-256 với evidence mới nhất local.
- [FR15-BUG-002](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/3): **REPRODUCED, REPORTED, OPEN – NOT FIXED**, severity **Major** được human chấp nhận; 12/12 ảnh liên kết khớp SHA-256 với evidence mới nhất local.
- [FR15-BUG-003](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/4): **REPRODUCED, REPORTED, OPEN – NOT FIXED**, severity **Major** được human chấp nhận; 8/8 ảnh liên kết khớp SHA-256 với evidence mới nhất local.

Kiểm tra GitHub chỉ đọc qua API issue/comments và ảnh công khai; không tạo hoặc sửa Issue. Nội dung Bug ID, case liên quan và hành vi expected/actual phù hợp bug local.

## Phân biệt các nguồn review

Bảy quyết định trên là Human Review trực tiếp của người dùng. ChatGPT hỗ trợ review theo lời người dùng, Codex self-review và kiểm tra ảnh/locator là các hoạt động AI; không gọi AI là reviewer human. Acceptance không có nghĩa SUT đã sửa bug hoặc mọi case Pass. Giới hạn category của013 vẫn còn, được chấp nhận trong phạm vi UI đã nêu.

## Lịch sử record trước xác nhận cuối (giữ nguyên)

# Human Review – FR-15

Trạng thái: **PENDING_HUMAN_REVIEW**.

Người dùng đã cho phép thiết kế, chỉnh sửa, thực thi và báo cáo FR-15; chưa có quyết định chấp nhận cuối đối với kết quả thực thi, bugs hoặc severity đề xuất. Reviewer human là người dùng trong phiên, chưa cung cấp họ tên; không tự gán tên hoặc thời điểm acceptance.

Phạm vi cần review: [17 test cases và AI Self-review](../workflow/05-fr15.md), [JSON](../../test-data/fr15-products.json), [ba specs](../../tests/FR-15/), [fixture](../../fixtures/fr15.fixture.js), [Page Object](../../pages/AdminProductsPage.js), [diff tự review](../workflow/05-fr15-self-review.diff) và [discovery 51 mục](phase-05-discovery.txt).

Quyết định thực tế của người dùng trong [Interaction 11](../audit/ai-audit.md#interaction-11): giữ nguyên 17 test cases/input/Expected Result và cấu trúc ba spec; cho phép chỉnh cần thiết/chạy ba browser; chấp nhận giới hạn FR15-013 vì UI không cho chọn category rỗng/không tồn tại; chưa tạo GitHub Issues. Đây là quyền thực hiện và feedback cụ thể, không phải acceptance cuối của kết quả/bug severity.

Người dùng cho biết đã được ChatGPT hỗ trợ review và truyền các nhận xét trong prompt; không có log phiên ChatGPT bên ngoài để tự xác nhận nội dung khác. AI Self-review của Codex nằm trong workflow/diff; không gọi ChatGPT hoặc Codex là reviewer human.

Đã chạy 51 lượt chính thức (27 Pass/24 Fail), giữ ba reports đầy đủ, lượt đầu 51 (3 Pass/48 Fail) và ba lượt kiểm chứng ảnh 014 (0 Pass/3 Fail) riêng. Cleanup 105/105 thành công; không còn sản phẩm synthetic. [Kết quả/lineage](../workflow/05-fr15-results.json), [diff chỉnh sau review](../workflow/05-fr15-execution-review.diff), [report headers](fr15-report-headers/) và [kiểm chứng hiển thị](../workflow/05-fr15-report-verification.json).

Nội dung chờ Human Review cuối: lỗi selector đã sửa và evidence bổ sung; số liệu 51 lượt chính thức; ba bug [001](../bugs/FR15-BUG-001.md), [002](../bugs/FR15-BUG-002.md), [003](../bugs/FR15-BUG-003.md); severity Major đề xuất; screenshots A/B trước/sau reload; quyết định đăng GitHub Issues sau này. Không tự xác nhận chấp nhận các mục này.

Bản record trước lượt chỉnh sửa/thực thi giữ tại [snapshot](../audit/captures/phase-05-before-execution/phase-05-fr15.md). Dừng **PENDING_HUMAN_REVIEW**, không triển khai FR-10 hoặc commit/push.
