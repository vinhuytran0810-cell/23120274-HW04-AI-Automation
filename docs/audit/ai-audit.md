# AI Audit Report

I use AI tools for the following tasks.

Thời gian được ghi nhận trong quá trình tương tác (UTC+7).

## Interaction 01

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 11:35:14 (UTC+7)

**User Prompt:**

````text
# Phase 01 – Repository Bootstrap and Agent Skill Development

## Context

I am completing HW04 – AI Automation Testing, an individual Software Testing assignment.

Student ID: 23120274
Working directory: E:\KiemThu\HW04
System Under Test: EShop
SUT repository: https://github.com/ttbhanh/eshop-sut

The assignment specification is provided in the HW04 PDF under docs/input/ if available.

The planned technology stack is JavaScript, Node.js, Playwright Test, JSON test data, and Playwright HTML Reporter.

## Objective

Establish a clean, maintainable repository foundation and create reusable Agent Skills before implementing any automation tests.

This phase is limited to repository initialization, skill development, documentation conventions, and workflow planning.

## Assignment constraints

The future implementation must satisfy the following requirements:

- Automate the same three web features selected in HW02, one from each of Pools A, B, and C.
- At least 12 automated test cases per feature.
- External JSON or CSV test data.
- At least three distinct assertion patterns.
- Each feature must execute on Chromium, Firefox, and WebKit.
- At least nine feature-browser HTML reports.
- Each HTML report must visibly display "Run by: 23120274" and a real ISO execution timestamp.
- Genuine SUT defects must be documented with screenshots and GitHub Issues.
- At least eight meaningful Git commits modifying actual test scripts.
- Mandatory AI Audit Report, Human Review, gap analysis, and a 200–300-word AI Critique.
- An unlisted Vietnamese-narrated demonstration video.
- No fabricated execution results, timestamps, defects, screenshots, human decisions, or audit records.

## Task 1 – Inspect the workspace

Inspect the current working directory.

Identify:

- Existing files and folders.
- Current Git status.
- Installed Node.js and npm versions.
- Whether the assignment PDF is available.
- Whether an existing SUT or HW02 test case file is present.

Do not install packages, clone the SUT, or modify unrelated files during this inspection.

If some input files are unavailable, document the missing inputs and continue with the independent bootstrap tasks.

## Task 2 – Initialize the repository structure

Create a minimal repository structure supporting:

- Reusable Agent Skills.
- Automation test scripts.
- External test data.
- Page objects and fixtures.
- Execution helpers.
- Browser-specific HTML reports.
- Test evidence.
- Workflow documentation.
- AI audit and human review records.
- Final submission documents.

Create AGENTS.md, README.md, .gitignore, and necessary directory placeholders.

Do not create fake automation tests, empty test files solely for future commit counting, or dummy HTML reports.

Do not introduce unnecessary frameworks, CI/CD configurations, or dependencies.

## Task 3 – Create the web-automation-testing skill

Create the skill under:

.agents/skills/web-automation-testing/SKILL.md

Use valid Agent Skill frontmatter and a clear, reusable description.

The skill must guide an agent through these stages:

1. Inspect requirements and existing test cases.
2. Analyze actual SUT source code and relevant web interfaces.
3. Identify business rules, dependencies, preconditions, and observable expected results.
4. Map existing test cases to automation scenarios without silently changing their intent.
5. Prepare external JSON or CSV test data.
6. Design stable selectors and reusable page interactions.
7. Generate data-driven Playwright test scripts.
8. Apply meaningful assertion patterns.
9. Perform static review and identify gaps.
10. Request actual human review before marking reviewed work as accepted.
11. Execute tests on the required browsers.
12. Classify failures as SUT defects, automation defects, test-data problems, environmental problems, or unresolved failures.
13. Generate genuine execution evidence and reports.
14. Maintain traceability between requirements, test cases, scripts, results, defects, and review decisions.

Include clear entry conditions, required inputs, expected outputs, quality gates, and stopping conditions.

The skill must prohibit:

- Inventing business rules.
- Weakening assertions to force passing results.
- Silently replacing expected results with actual behavior.
- Using arbitrary fixed waits without justification.
- Generating fake execution evidence.
- Treating AI self-review as human review.

Keep the core SKILL.md concise. Place detailed checklists, report templates, and supporting guidance in references or assets directories where appropriate.

The core automation skill must be reusable for other web testing assignments and must not hardcode EShop-specific business rules.

## Task 4 – Create the ai-audit-logging skill

Create the skill under:

.agents/skills/ai-audit-logging/SKILL.md

The skill must support recording:

- AI tool name.
- Actual interaction date and time.
- Exact user prompt.
- Actual AI output.
- Modified files.
- Decisions made by AI.
- Known limitations and unresolved assumptions.
- Human feedback and corrections when actually provided.
- Relevant evidence references.

Create an audit-entry template and a human-review template.

Clearly distinguish AI self-review from actual human review.

If human feedback is not available, use PENDING_HUMAN_REVIEW.

Do not claim access to historical conversation logs that are not available in the current environment.

If full AI output cannot be captured automatically, document the limitation and specify a manual capture procedure.

Record the current interaction using the information actually available.

## Task 5 – Create repository-level instructions

In AGENTS.md, define:

- Assignment constraints.
- Skill invocation rules.
- Phase-based workflow.
- Documentation conventions.
- Git commit conventions.
- Evidence integrity rules.
- Human review requirements.
- Scope control.
- Rules for handling unavailable information.

Do not allow the agent to proceed to later phases automatically.

## Task 6 – Produce the bootstrap report

Create:

docs/workflow/00-bootstrap.md

The report must include:

1. Workspace inspection results.
2. Assignment requirements understood.
3. Repository structure created.
4. Files created or modified.
5. Agent Skill design and usage instructions.
6. Skill quality self-review.
7. Proposed implementation workflow.
8. Proposed meaningful Git commit plan.
9. Missing inputs and unresolved assumptions.
10. Decisions requiring human approval.
11. Exact next steps for Phase 02.

Use plain Markdown and explain technical abbreviations when first introduced.

## Restrictions

- Do not select the three features.
- Do not implement automation scripts.
- Do not invent HW02 test cases.
- Do not execute browser tests.
- Do not generate execution reports.
- Do not create GitHub Issues.
- Do not fabricate audit information.
- Do not commit or push automatically.
- Do not proceed to Phase 02.

After completing this phase, provide a concise summary of actual changes, unresolved issues, and the path to 00-bootstrap.md.

Stop at the Phase 01 review gate.
````

**AI Output:**

````text
Phase 01 is complete: repository structure, instructions, two reusable skills, audit templates, current audit record, and workflow plan are created.

Both skills passed validation; local links and input integrity checks passed.

Unresolved: HW02 cases/features and SUT checkout are missing; PDF contents remain unverified; full conversation capture is partial.

No tests, execution reports, commits, or pushes were created. Stopped at **PENDING_HUMAN_REVIEW**.

[Read the bootstrap report](E:/KiemThu/HW04/docs/workflow/00-bootstrap.md).
````

---

## Interaction 02

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 13:51:24 (UTC+7)

**User Prompt:**

````text
Apply the following reviewed corrections to the existing HW04 repository.

1. Keep the existing repository structure and web-automation-testing skill unchanged.
2. Simplify the ai-audit-logging skill and its audit-entry template. The AI Audit Report must contain exactly four columns:
   - AI Tool Name
   - Date and Time
   - User Prompt
   - AI Output

   Preserve actual prompts and outputs. Do not fabricate unavailable information. Long prompts and outputs may reference complete transcript files.
3. Remove human review, file manifests, AI decisions, hashes, and other additional fields from the AI Audit Report schema. Keep human review separate under docs/reviews/.
4. Convert the existing Phase 01 audit entry into the four-column format. Preserve existing raw captures. Clearly indicate any missing timestamps or incomplete outputs.
5. Update AGENTS.md and README.md to reflect the corrected audit requirements.
6. Update .gitignore so that the required final HTML reports can be tracked in the public GitHub repository. Continue excluding dependencies, credentials, authentication state, and temporary execution files.
7. Record this actual AI interaction using the corrected audit format.

Do not redesign the automation skill, introduce new workflows, install dependencies, select features, implement tests, commit, or push.



Report the actual modified files and stop.
````

**AI Output:**

````text
Applied and validated the corrections.

Modified:

- `AGENTS.md`
- `README.md`
- `.gitignore`
- `.agents/skills/ai-audit-logging/SKILL.md`
- `.agents/skills/ai-audit-logging/assets/audit-entry.md`
- `.agents/skills/ai-audit-logging/references/capture-procedure.md`
- `docs/audit/phase-01-bootstrap.md`

Added this interaction’s audit record and captures:

- `docs/audit/phase-01-audit-corrections.md`
- `docs/audit/captures/phase-01-audit-corrections-user-prompt.txt`
- `docs/audit/captures/phase-01-audit-corrections-ai-output-excerpt.md`

Four-column schemas and report trackability passed checks. Repository structure, automation skill, and existing raw captures remain unchanged. No commits or pushes.
````

---

## Interaction 03

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 14:07:22 (UTC+7)

**User Prompt:**

````text
# Phase 02 – Kiểm tra môi trường và phân tích SUT

Đọc AGENTS.md và sử dụng hai Agent Skills hiện có:

- $web-automation-testing
- $ai-audit-logging

Tôi cho phép chuyển sang Phase 02.



Source code EShop đã được copy vào repository HW04. Hãy xác định vị trí source trong workspace.



Ba feature cần thực hiện trong HW04:

- FR-04 – Personal Profile Management.
- FR-10 – Order State Machine.
- FR-15 – Product Management CRUD.

## 1. Kiểm tra môi trường

- Kiểm tra phiên bản Node.js, npm và Git.
- Đọc tài liệu hướng dẫn cài đặt và khởi chạy EShop.
- Xác định các thành phần cần khởi chạy để kiểm thử Web Frontend.
- Xác định các dependencies, cấu hình môi trường, cơ sở dữ liệu và tài khoản kiểm thử cần thiết.
- Kiểm tra những thành phần nào đã có sẵn và những thành phần nào còn thiếu.
- Kiểm tra source EShop có đang bị Git theo dõi trong repository HW04 hay không.

Ghi kết quả vào docs/workflow/01-environment.md.

## 2. Phân tích SUT

Đọc SRS và source code liên quan đến FR-04, FR-10 và FR-15.



Đối với mỗi feature, xác định:

- Yêu cầu chức năng theo SRS.
- Business rules và các ràng buộc dữ liệu.
- Các trang và thao tác tương ứng trên Web UI.
- Các thành phần giao diện và selector có thể sử dụng khi automation.
- Điều kiện tiên quyết và dữ liệu cần chuẩn bị.
- Những khác biệt giữa yêu cầu trong SRS và implementation nếu phát hiện.

Đính kèm đường dẫn file và vị trí dòng code liên quan để thuận tiện kiểm chứng.



Phân biệt rõ yêu cầu trong SRS với hành vi hiện tại của source code. Không mặc định implementation hiện tại là đúng.



Nếu thiếu SRS hoặc có yêu cầu không rõ ràng, ghi nhận và báo lại, không tự suy diễn.



Ghi kết quả vào docs/workflow/02-sut-analysis.md.

## 3. AI Audit

Ghi nhận tương tác này theo đúng bốn cột:

- AI Tool Name
- Date and Time
- User Prompt
- AI Output

## 4. Giới hạn

- Chưa thiết kế test cases.
- Chưa cài đặt Playwright hoặc dependencies.
- Chưa viết automation scripts.
- Không thay đổi source code EShop.
- Không kết luận bug chỉ dựa trên phân tích tĩnh.
- Không tự commit hoặc push.
- Không thực hiện công việc ngoài phạm vi Phase 02.

Sau khi hoàn thành, tóm tắt kết quả, những vấn đề còn tồn tại và dừng lại để tôi review.
````

**AI Output:**

````text
Đã hoàn thành Phase 02:

- [Kiểm tra môi trường](E:/KiemThu/HW04/docs/workflow/01-environment.md)
- [Phân tích FR-04, FR-10, FR-15](E:/KiemThu/HW04/docs/workflow/02-sut-analysis.md)
- [AI Audit đúng bốn cột](E:/KiemThu/HW04/docs/audit/phase-02-analysis.md)

Source ở `eshop-sut/`, có Git riêng và đang bị HW04 ignore. SRS nằm trong README của source.

Còn tồn tại: dependencies chưa cài; các cổng ứng dụng chưa hoạt động; backend reset DB khi khởi động; mật khẩu trong setup guide khác SRS/seed; quyền admin hủy đơn `shipping` chưa rõ; thiếu case HW02 gốc.

Đã ghi các chênh lệch tĩnh kèm vị trí code, **chưa kết luận bug**. Xác minh source và SQLite không đổi. Không thiết kế/chạy test, commit hoặc push.

Dừng tại **PENDING_HUMAN_REVIEW**.
````

---

## Interaction 04

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 14:28:30 (UTC+7)

**User Prompt:**

````text
# Phase 03 – Thiết lập môi trường và Playwright

Đọc AGENTS.md và sử dụng hai Agent Skills hiện có:

- $web-automation-testing
- $ai-audit-logging

Đọc kết quả Phase 02 trong:

- docs/workflow/01-environment.md
- docs/workflow/02-sut-analysis.md

Tôi cho phép chuyển sang Phase 03.

## 1. Thiết lập SUT

- Cài đặt dependencies cho backend, frontend-web và frontend-admin dựa trên package-lock.json hiện có.
- Không cài đặt frontend-mobile.
- Sao lưu database.sqlite hiện tại trước khi khởi động Backend vì source có cơ chế reset database khi startup.
- Khởi chạy Backend, Frontend Web và Frontend Admin.
- Kiểm tra các service thực sự hoạt động.
- Kiểm tra đăng nhập bằng tài khoản demo user và admin.
- Ghi nhận URL và lệnh khởi chạy thực tế để có thể sử dụng lại.

Không sửa source code EShop để xử lý lỗi ứng dụng. Nếu gặp lỗi môi trường, phân tích nguyên nhân và báo lại nếu cần thay đổi source.



Không sử dụng run_servers.sh vì script không phù hợp với Windows.

## 2. Thiết lập Playwright

Tại thư mục gốc HW04:

- Khởi tạo package.json.
- Cài đặt Playwright Test.
- Cài đặt Chromium, Firefox và WebKit.
- Sử dụng JavaScript.
- Tạo playwright.config.js.
- Cấu hình ba browser projects.
- Cấu hình Playwright HTML Reporter để có thể xuất report riêng cho từng feature trên từng browser.
- Thiết lập cơ chế hiển thị "Run by: 23120274" và ISO timestamp thực tế trên HTML report.

Đảm bảo có thể chạy từng feature trên từng browser và lưu report vào thư mục riêng mà không ghi đè kết quả của những lượt chạy khác.



Không tạo thêm framework hoặc dependency không cần thiết.

## 3. Kiểm tra môi trường

Xác minh Playwright có thể khởi chạy cả ba browser và truy cập SUT.



Chưa thiết kế hoặc triển khai test cases nghiệp vụ cho FR-04, FR-10 và FR-15.



Nếu cần script tạm thời để kiểm tra môi trường, không tính script này vào số lượng test cases hoặc commit test scripts của bài tập.



Không tạo báo cáo kết quả nghiệp vụ giả.

## 4. Output

Ghi kết quả thực tế vào:



docs/workflow/03-setup.md



Nội dung gồm:

- Dependencies đã cài đặt.
- Lệnh khởi chạy SUT.
- URL thực tế của các service.
- Kết quả kiểm tra đăng nhập.
- Cấu hình Playwright.
- Cách chạy từng browser và xuất HTML report.
- Kết quả xác minh ba browser.
- Các vấn đề còn tồn tại.

Ghi nhận AI Audit theo đúng bốn cột đã quy định trong Skill.

## 5. Giới hạn

- Không yêu cầu test cases HW02.
- Không sửa source code EShop.
- Không thiết kế test cases nghiệp vụ.
- Không tạo bug report ở phase này.
- Không tự commit hoặc push.
- Không chuyển sang phase tiếp theo.

Hoàn thành việc thiết lập môi trường, báo cáo kết quả thực tế và dừng lại để tôi review.
````

**AI Output:**

````text
Đã hoàn thành Phase 03:

- Backend, Web và Admin đang chạy tại các cổng **3000, 5173, 5174**.
- Đã sao lưu SQLite trước startup; bản sao giữ nguyên **3 đơn hàng cũ**.
- Đã cài Playwright Test **1.66.0** và ba browser.
- Chromium, Firefox, WebKit đều truy cập SUT và đăng nhập user/admin thành công.
- Đã xác minh HTML report hiển thị **“Run by: 23120274”**, timestamp ISO thực tế và đường dẫn riêng cho từng lượt.

Lưu ý: backend đã reset DB theo source; DB hiện có **0 đơn hàng**. Code và lockfile SUT không đổi.

Chi tiết lệnh chạy, cấu hình, backup và kết quả: [03-setup.md](E:/KiemThu/HW04/docs/workflow/03-setup.md). [AI Audit](E:/KiemThu/HW04/docs/audit/phase-03-setup.md) có đúng bốn cột.

Không triển khai test nghiệp vụ, commit hoặc push. Dừng tại **PENDING_HUMAN_REVIEW**.
````

---

## Interaction 05

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 14:53:28 (UTC+7)

**User Prompt:**

````text
# Phase 04 – Automation FR-04: Từ thiết kế đến Human Review

Đọc AGENTS.md và sử dụng hai Agent Skills:

- $web-automation-testing
- $ai-audit-logging

Đọc SRS trong eshop-sut/README.md và các báo cáo Phase 02, Phase 03.



Tôi cho phép thực hiện liên tục các bước dưới đây cho FR-04 – Personal Profile Management. Không cần dừng hoặc hỏi xác nhận giữa các bước, trừ khi có yêu cầu nghiệp vụ chưa rõ ảnh hưởng trực tiếp đến kết quả kiểm thử.

## Bước 1 – Phân tích yêu cầu và giao diện

- Đọc lại các yêu cầu FR-04 trong SRS.
- Kiểm tra SUT đang hoạt động.
- Quan sát Web UI thực tế để xác minh selectors và luồng thao tác.
- Xác định điều kiện tiên quyết và cách chuẩn bị dữ liệu độc lập cho mỗi test case.

## Bước 2 – Thiết kế test cases

Thiết kế tối thiểu 12 test cases khác nhau cho FR-04, có thể automation thông qua Web Frontend.



Tập trung vào các yêu cầu trong SRS:

- Cập nhật họ tên.
- Cập nhật số điện thoại.
- Cập nhật địa chỉ giao hàng.
- Điện thoại bắt đầu bằng 0.
- Điện thoại dài 10–11 chữ số.
- Email không được thay đổi qua giao diện.
- Các yêu cầu FR-04 khác có thể kiểm thử qua Web UI.

Sử dụng Positive, Negative và Edge cases khi phù hợp.



Mỗi test case cần có ID, mục tiêu, điều kiện tiên quyết, test data, các bước thực hiện và Expected Result.



Không tự bổ sung business rules ngoài SRS. Không thiết kế test case dựa hoàn toàn vào những lỗi đã phát hiện trong source code.

## Bước 3 – Chuẩn bị test data

- Chuyển dữ liệu kiểm thử sang file JSON riêng trong test-data/.
- Liên kết dữ liệu với Test Case ID tương ứng.
- Lưu input và expected result cần thiết.
- Không hardcode bộ test data dưới dạng array hoặc object trong test scripts.
- Đảm bảo dữ liệu và điều kiện tiên quyết không làm các test case phụ thuộc vào thứ tự chạy.

## Bước 4 – Sinh automation scripts

Sử dụng Playwright Test và JavaScript với framework hiện có.

- Đặt test scripts trong tests/FR-04/.
- Chuyển toàn bộ test cases đã thiết kế thành automation scripts.
- Sử dụng external JSON test data.
- Áp dụng ít nhất ba assertion patterns khác nhau, phù hợp với mục tiêu kiểm thử.
- Ưu tiên selectors ổn định và cơ chế auto-wait của Playwright.
- Xử lý native JavaScript alert đúng cách.
- Kiểm tra kết quả thực tế và dữ liệu được lưu khi phù hợp, không chỉ kiểm tra thông báo thành công.
- Không thay đổi Expected Result để phù hợp với hành vi sai của SUT.
- Chỉ tạo helper hoặc Page Object khi thực sự cần thiết.

Giữ nguyên cấu hình Playwright hiện tại nếu không phát hiện vấn đề ảnh hưởng trực tiếp đến việc triển khai.

## Bước 5 – AI Self-review

Sau khi sinh scripts, tự kiểm tra:

- Số lượng test cases và mức độ bao phủ yêu cầu FR-04.
- Sự tương ứng giữa test cases, JSON data và automation scripts.
- Tính chính xác của Expected Result.
- Chất lượng selectors và assertions.
- Việc xử lý dữ liệu giữa các test case.
- Khả năng chạy trên ba browsers.
- Những hạn chế, thiếu sót hoặc giả định còn tồn tại.

Kiểm tra syntax và sử dụng Playwright --list để xác minh test cases được nhận diện đúng.



Không coi AI Self-review là Human Review.



Giữ lại phiên bản script ban đầu và ghi nhận các chỉnh sửa thực tế trong quá trình AI Self-review để phục vụ phân tích AI.

## Bước 6 – Chuẩn bị kết quả cho Human Review

Ghi kết quả vào docs/workflow/04-fr04.md, gồm:

- Yêu cầu FR-04 được kiểm thử.
- Danh sách test cases.
- Cách tổ chức JSON test data.
- Các automation scripts đã tạo.
- Các assertion patterns đã sử dụng.
- Kết quả AI Self-review.
- Những hạn chế hoặc điểm cần Human Review.

Ghi nhận tương tác AI theo đúng bốn cột của AI Audit Report.



Đề xuất các mốc Git commit có ý nghĩa dựa trên những thay đổi test scripts thực tế. Không tạo commit giả hoặc chia nhỏ thay đổi một cách hình thức.

## Giới hạn

- Chỉ thực hiện FR-04.
- Không bắt buộc sử dụng lại test cases HW02.
- Không sửa source code EShop.
- Chưa thực thi bộ test nghiệp vụ.
- Không tạo HTML report nghiệp vụ hoặc kết quả Pass/Fail giả.
- Không tạo bug report hoặc GitHub Issues khi chưa xác minh lỗi.
- Không tự xác nhận Human Review.
- Không tự commit hoặc push.
- Không triển khai FR-10 và FR-15.

Thực hiện tuần tự tất cả các bước trên trong cùng phiên làm việc. Sau khi hoàn thành, liệt kê các file đã tạo hoặc sửa và dừng tại Human Review với trạng thái PENDING_HUMAN_REVIEW.
````

**AI Output:**

````text
Đã thiết kế và triển khai **14 case FR-04**. Syntax hợp lệ; `--list` nhận diện **42 mục trên ba browser**. Tất cả case nghiệp vụ vẫn **NOT_RUN**.

Báo cáo đầy đủ: [04-fr04.md](E:/KiemThu/HW04/docs/workflow/04-fr04.md).

Các file tạo/sửa:

```text
README.md
tests/FR-04/profile.spec.js
test-data/fr04-profile.json
fixtures/fr04.fixture.js
pages/ProfilePage.js
docs/workflow/04-fr04.md
docs/workflow/04-fr04-self-review.diff
docs/reviews/phase-04-fr04.md
docs/reviews/phase-04-discovery.txt
docs/audit/phase-04-fr04.md
docs/audit/captures/phase-04-user-prompt.txt
docs/audit/captures/phase-04-ai-output-excerpt.md
docs/audit/captures/phase-04-initial/
  profile.spec.js
  fr04.fixture.js
  ProfilePage.js
  fr04-profile.json
```

Artifacts local bị ignore trong `tmp/fr04/`: `observe-ui.js`, `ui-observation.json`, `profile-ui.png`, `source-baseline.json`, `render-catalogue.py`.

Đã giữ bản đầu và diff self-review thực tế. Không đổi Expected Result, source SUT hoặc cấu hình Playwright; không chạy suite, tạo report nghiệp vụ, commit hay push.

Dừng tại **PENDING_HUMAN_REVIEW**.
````

---

## Interaction 06

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 15:26:36 (UTC+7)

**User Prompt:**

````text
# Phase 04 – Chỉnh sửa, thực thi và hoàn thành FR-04

Đọc AGENTS.md và sử dụng hai Agent Skills:

- $web-automation-testing
- $ai-audit-logging

Đọc báo cáo docs/workflow/04-fr04.md và toàn bộ automation FR-04 hiện tại.

Thực hiện liên tục các bước sau đến khi hoàn thành FR-04. Không cần dừng giữa các bước, trừ khi có blocker hoặc yêu cầu nghiệp vụ chưa rõ.

## Bước 1 – Xử lý nhận xét review

Các file FR-04 đã được ChatGPT hỗ trợ review. Giữ nguyên 14 test cases, input, Expected Result và cấu trúc hiện tại.

Thực hiện các nội dung sau:

1. Giữ nguyên fr04-profile.json vì dữ liệu và Expected Result đã phù hợp với SRS.

2. Giữ nguyên thiết kế tạo tài khoản riêng và cleanup trong fr04.fixture.js. Kiểm tra các endpoint setup, oracle và cleanup có tương thích với implementation không. Đặc biệt, API helper hiện luôn gọi response.json(); xác minh các response thành công có body JSON hay không và chỉ sửa nếu cần.

3. Giữ nguyên selectors trong ProfilePage.js nếu hoạt động đúng.

4. Review submitAndAcceptAlert(). Listener hiện được đăng ký trước khi click và accept dialog đúng cách, nhưng helper bắt buộc xuất hiện dialog mới hoàn tất. Không biến native alert thành yêu cầu nghiệp vụ. Cải thiện cơ chế xử lý feedback nếu cần, đồng thời bảo đảm thao tác submit đã hoàn tất trước khi kiểm tra dữ liệu lưu.

5. Loại bỏ assertion bắt buộc feedback.type phải bằng alert trong profile.spec.js vì SRS không quy định loại thông báo này. Vẫn thu thập nội dung alert thực tế để hỗ trợ phân tích lỗi.

6. Đảm bảo test case âm không Pass sai do kiểm tra baseline trước khi thao tác cập nhật bất đồng bộ hoàn tất. Đối chiếu luồng validation và PUT trong source để chọn cơ chế đồng bộ phù hợp. Không dùng waitForTimeout hoặc fixed sleep.

7. Giữ nguyên profile.expectValues() vì helper đã kiểm tra tên, điện thoại, địa chỉ và email.

8. Review FR04-013 và FR04-014. Kiểm tra ownership và role dựa trên dữ liệu sau khi thao tác hoàn tất. Không kết luận invariant đã được xác minh sau cập nhật thành công nếu chính thao tác cập nhật thất bại. Giữ phạm vi kiểm thử Web UI, không mở rộng thành API security testing.

Chỉ chỉnh sửa những vấn đề thực sự tồn tại. Không thêm framework, dependency, test cases hoặc business rules ngoài phạm vi.

Ghi lại nhận xét, thay đổi trước/sau và lý do sửa. Phân biệt nhận xét do ChatGPT hỗ trợ review, AI Self-review và quyết định thực tế của người dùng. Không tự xác nhận Human Review thay người dùng.

## Bước 2 – Thực thi automation

Kiểm tra SUT đang hoạt động.

Không restart backend nếu không cần thiết vì startup sẽ reset database.

Kiểm tra syntax và test discovery sau chỉnh sửa.

Chạy đầy đủ 14 test cases trên ba browser:

npm.cmd run test:feature -- FR-04 chromium

npm.cmd run test:feature -- FR-04 firefox

npm.cmd run test:feature -- FR-04 webkit

Không dừng các lượt chạy tiếp theo chỉ vì một lượt trả exit code khác 0 do test Fail.

Mỗi browser phải có HTML report riêng, hiển thị Run by: 23120274 và ISO timestamp thực tế.

## Bước 3 – Phân tích kết quả

Đối với mỗi test case Fail, xác định nguyên nhân:

- Lỗi automation.
- Lỗi dữ liệu hoặc môi trường.
- Lỗi SUT.
- Lỗi chưa xác định được.

Kiểm tra các test case đã thực sự đi qua hành động nghiệp vụ, không chỉ thất bại ở setup hoặc cleanup.

Nếu phát hiện lỗi automation, chỉnh sửa và chạy lại các test bị ảnh hưởng. Sau khi sửa hoàn tất, chạy lại đầy đủ feature trên cả ba browser nếu thay đổi ảnh hưởng đến kết quả trước đó.

Giữ lại bằng chứng các lượt chạy thực tế. Xác định rõ ba report chính thức dùng cho bài nộp.

Không sửa Expected Result hoặc source EShop để ép test Pass.

Kiểm tra cleanup và xác nhận các tài khoản synthetic đã được xóa. Không xóa dữ liệu ngoài phạm vi test.

## Bước 4 – Bug reporting

Đối với các lỗi SUT đã được xác minh:

- Ghi bug report bằng Markdown.
- Có Bug ID, tiêu đề, Steps to Reproduce, Expected Result và Actual Result.
- Liên kết test case ID và browser bị ảnh hưởng.
- Lưu screenshot thực tế thể hiện lỗi.
- Gom các test case Fail do cùng nguyên nhân gốc vào một bug phù hợp.

Nếu screenshot tự động chưa thể hiện rõ lỗi, tái hiện và chụp bằng chứng phù hợp.

Chưa tự tạo GitHub Issues. Chuẩn bị nội dung và screenshot để tôi review trước khi đăng.

Không kết luận những nghi vấn từ phân tích tĩnh là bug khi chưa tái hiện thực tế.

## Bước 5 – Tổng hợp kết quả

Cập nhật docs/workflow/04-fr04.md với:

- Nội dung review và các chỉnh sửa thực tế.
- Kết quả từng test case trên ba browser.
- Tổng số test cases automated, executed, passed và failed.
- Đường dẫn ba HTML reports chính thức.
- Danh sách bug đã xác minh.
- Các hạn chế hoặc test case chưa thực thi được nếu có.
- Những vấn đề AI làm sai hoặc bỏ sót và nguyên nhân nếu có căn cứ.

Mở HTML reports để xác nhận MSSV và ISO timestamp thực sự hiển thị.

Kiểm tra report, trace, screenshot và log trước khi đưa lên public GitHub. Không công khai token hoặc dữ liệu nhạy cảm.

Ghi nhận AI Audit theo đúng bốn cột của đề bài.

## Giới hạn

- Chỉ thực hiện FR-04.
- Không sửa source EShop.
- Không thay đổi Expected Result để ép test Pass.
- Không tạo bằng chứng giả.
- Không tự xác nhận Human Review.
- Không tự commit hoặc push.
- Không triển khai FR-10 và FR-15.
- Không thêm công việc ngoài yêu cầu đề bài.

Hoàn thành các bước trên, tóm tắt kết quả thực tế, liệt kê các file tạo/sửa, đề xuất commit dựa trên thay đổi test scripts thực tế và dừng để tôi review lần cuối FR-04.
````

**AI Output:**

````text
Đã hoàn tất chỉnh sửa và chạy **14 case FR-04 trên ba browser**:

| Browser | Pass | Fail |
|---|---:|---:|
| Chromium | 6 | 8 |
| Firefox | 6 | 8 |
| WebKit | 6 | 8 |
| **Tổng 42 lượt** | **18** | **24** |

24 Fail được gom vào [FR04-BUG-001](E:/KiemThu/HW04/docs/bugs/FR04-BUG-001.md): validation điện thoại sai SRS. Có screenshot và dữ liệu tái hiện thật. FR04-013/014 chưa xác minh invariant sau cập nhật thành công vì thao tác lưu bị chặn.

Đã xác nhận **0 tài khoản synthetic còn lại**. JSON, fixture, selectors và source SUT được giữ nguyên. Reports hiển thị MSSV/ISO; mật khẩu trong step labels đã được che, bản gốc giữ private.

Các file sửa chính: `ProfilePage.js`, `profile.spec.js`, README, báo cáo FR-04 và record review. Các file mới gồm reports, bug/evidence, diff, kết quả JSON và audit:

- [Báo cáo và ba report chính thức](E:/KiemThu/HW04/docs/workflow/04-fr04.md)
- [Danh sách file đầy đủ](E:/KiemThu/HW04/docs/workflow/04-fr04-execution-files.txt)

Đề xuất commit: `test(fr04): synchronize profile writes and gate post-update invariants`.

Chưa tạo GitHub Issue, commit hoặc push. **PENDING_HUMAN_REVIEW**.
````

---

## Interaction 07

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 17:07:12 (UTC+7)

**User Prompt:**

````text
# Hoàn tất FR-04 và chuẩn hóa AI Audit Report

Đọc AGENTS.md và sử dụng hai Agent Skills:

- $web-automation-testing
- $ai-audit-logging

Chỉ hoàn thiện FR-04 và chuẩn hóa AI Audit Report. Chưa triển khai FR-15 hoặc FR-10.

## Bước 1 – Cập nhật thông tin GitHub

Repository:



[https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation)



GitHub Issue FR04-BUG-001:



[https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/1](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/1)



Issue đã được tạo với bốn screenshot evidence.



Cập nhật URL repository và Issue vào README.md, docs/workflow/04-fr04.md và docs/bugs/FR04-BUG-001.md tại những vị trí phù hợp.



Giữ trạng thái bug đã tái hiện và đã báo cáo trên GitHub. Không đánh dấu bug đã được sửa.

## Bước 2 – Hoàn tất Human Review FR-04

Tôi xác nhận các quyết định review sau khi gửi prompt này:

- Chấp nhận 14 test cases và automation scripts hiện tại.
- Chấp nhận kết quả 42 lượt thực thi, gồm 18 Pass và 24 Fail.
- Chấp nhận FR04-BUG-001 với severity Major.
- Bốn screenshot trước submit và sau reload của FR04-002, FR04-006 phù hợp với kết quả kiểm thử.
- Chấp nhận những chỉnh sửa automation sau review.
- Ghi nhận FR04-013 và FR04-014 chưa xác minh được invariant sau cập nhật thành công.

Cập nhật record Human Review hiện có, báo cáo FR-04, bug report và README.md.



Phân biệt Human Review, AI Self-review và các nhận xét do ChatGPT hỗ trợ.



Không tự bổ sung quyết định Human Review ngoài nội dung tôi xác nhận.

## Bước 3 – Tổng hợp AI Audit Report

Hiện tại AI Audit đang được lưu thành nhiều file Markdown riêng theo từng phase.



Tổng hợp toàn bộ bản ghi hiện có vào một file duy nhất:



docs/audit/ai-audit.md



Sử dụng lời khai báo:



"I use AI tools for the following tasks."



Mỗi tương tác được trình bày theo cấu trúc Markdown sau:

## Interaction 01

**AI Tool Name:** Tên công cụ AI thực tế.



**Date and Time:** Thời gian tương tác thực tế.



**User Prompt:**



Nội dung prompt nguyên bản.



**AI Output:**



Nội dung phản hồi thực tế.

---

Yêu cầu:

- Không sử dụng bảng Markdown.
- Mỗi tương tác chỉ có đúng bốn trường thông tin trên.
- Tổng hợp đầy đủ các tương tác hiện có, không tạo bản ghi trùng lặp.
- Sắp xếp theo thời gian nếu có đủ thông tin.
- Ưu tiên lưu trực tiếp nội dung prompt và output trong ai-audit.md.
- Không tự tóm tắt hoặc rút gọn nội dung rồi coi đó là bản ghi nguyên bản.
- Không bịa timestamp, prompt hoặc output bị thiếu.
- Đánh dấu rõ nội dung chưa đầy đủ để tôi bổ sung từ lịch sử chat.

Sau khi xác minh việc tổng hợp không làm mất dữ liệu, loại bỏ các file báo cáo audit riêng theo phase đã được thay thế.



Giữ nguyên bản ghi gốc, snapshot và bằng chứng trong captures/.



Cập nhật các liên kết đang trỏ tới những file audit riêng đã được thay thế.

## Bước 4 – Cập nhật Agent Skill ghi AI Audit

Cập nhật các file:

- .agents/skills/ai-audit-logging/SKILL.md
- Template audit hiện có.
- Các quy định liên quan trong AGENTS.md.

Áp dụng chính xác các quy tắc sau:

1. Chỉ sử dụng docs/audit/ai-audit.md làm file AI Audit Report chính.
2. Sau mỗi tương tác, ghi thêm một mục Interaction mới vào cuối file.
3. Mỗi mục chỉ gồm AI Tool Name, Date and Time, User Prompt và AI Output.
4. Không sử dụng bảng.
5. Không tạo thêm file báo cáo audit riêng cho từng phase.
6. Không ghi đè hoặc xóa các tương tác trước đó.
7. Ghi nội dung prompt và output thực tế, không thay bằng bản tóm tắt.
8. Nếu chưa thể truy cập đầy đủ output hoặc timestamp, ghi rõ phần còn thiếu để người dùng bổ sung từ lịch sử chat.
9. Không gộp Human Review hoặc AI Critique vào AI Audit Report.

Chỉ chỉnh sửa Skill AI Audit theo các quy tắc trên. Không thiết kế lại Skill automation.



Ghi nhận cả tương tác hiện tại vào ai-audit.md bằng thông tin thực tế có thể truy cập.

## Bước 5 – Kiểm tra hoàn tất FR-04

Kiểm tra các nội dung:

- 14 automated test cases.
- External JSON test data.
- Automation scripts và assertion patterns.
- 42 lượt thực thi trên ba browser.
- Ba HTML reports có MSSV và ISO timestamp.
- Bug report, GitHub Issue và screenshot evidence.
- Human Review và các chỉnh sửa automation.
- AI Audit Report đã được tổng hợp đúng định dạng.

Nếu thiếu nội dung nào, báo lại cụ thể.

## Giới hạn

- Không chạy lại FR-04.
- Không sửa automation scripts FR-04.
- Không sửa HTML reports hoặc kết quả kiểm thử.
- Không sửa source EShop.
- Không tạo thêm GitHub Issue.
- Không tự commit hoặc push.
- Không triển khai FR-15 hoặc FR-10.
- Không bổ sung công việc ngoài phạm vi trên.

Sau khi hoàn thành, liệt kê các file đã tạo, sửa hoặc loại bỏ; báo cáo những thông tin AI Audit còn thiếu và dừng lại để tôi kiểm tra.
````

**AI Output:**

````text
Đã hoàn tất:

- FR-04 được ghi nhận **Human Review ACCEPTED** đúng sáu quyết định bạn xác nhận.
- [Issue #1](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/1) được liên kết, severity **Major**, trạng thái **Open/chưa fixed**. Bốn ảnh trên GitHub khớp evidence local.
- [AI Audit mới](E:/KiemThu/HW04/docs/audit/ai-audit.md) có **7 Interaction**, mỗi mục đúng bốn trường, không dùng bảng.

Các file thay đổi:

- **Sửa:** `AGENTS.md`, `README.md`; skill audit, template và capture procedure; `docs/bugs/FR04-BUG-001.md`; `docs/reviews/phase-04-fr04.md`; các workflow `00-bootstrap.md`, `02-sut-analysis.md`, `03-setup.md`, `04-fr04.md`.
- **Tạo:** `docs/audit/ai-audit.md`; các capture prompt/output hiện tại, phản hồi cuối đang thấy, kiểm chứng hợp nhất và GitHub; chín snapshot gốc trong `captures/pre-consolidation/`.
- **Loại bỏ sau kiểm chứng:** sáu audit riêng `phase-01-bootstrap.md`, `phase-01-audit-corrections.md`, `phase-02-analysis.md`, `phase-03-setup.md`, `phase-04-fr04.md`, `phase-04-execution.md`.

**Audit còn thiếu:** timestamp tin nhắn chính xác và toàn bộ commentary/tool transcript của cả bảy tương tác; Interaction 07 chưa có bản export phản hồi cuối. Các phần thiếu đã đánh dấu để bạn bổ sung.

Không chạy lại test, sửa scripts/reports/results/source, tạo Issue mới, commit hoặc push. Dừng để bạn kiểm tra.
````

---

## Interaction 08

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 17:29:21 (UTC+7)

**User Prompt:**

````text
Sử dụng $ai-audit-logging để hoàn thiện hai nội dung sau:

1. Cập nhật SKILL.md và hướng dẫn capture liên quan: khi bổ sung timestamp hoặc AI Output còn thiếu của một Interaction cũ, cập nhật trực tiếp trường tương ứng trong Interaction đó. Không tạo Interaction mới chỉ để bổ sung dữ liệu cũ. Giữ nguyên những nội dung thực tế đã ghi nhận.
2. AI Audit chỉ cần ghi đúng bốn trường theo đề bài. Không bắt buộc thu thập toàn bộ commentary, tool calls/results hoặc metadata của tin nhắn. Ưu tiên ghi đầy đủ prompt nguyên bản, phản hồi cuối thực tế và liên kết đến các artifact do AI tạo ra. Ghi thời gian thực tế có thể xác minh, không bịa timestamp.

Nếu có thể truy cập phản hồi cuối của Interaction 07, bổ sung trực tiếp vào AI Output của Interaction 07.



Ghi nhận tương tác hiện tại vào docs/audit/ai-audit.md theo Skill đã cập nhật.



Không tạo thêm file audit riêng, không thay đổi automation scripts, reports hoặc source SUT. Không tự commit hoặc push. Chưa triển khai FR-15.
````

**AI Output:**

````text
Đã cập nhật Skill, hướng dẫn capture, template, `AGENTS.md` và `README.md`:

- Bổ sung dữ liệu thiếu trực tiếp trong Interaction cũ, giữ nguyên nội dung thực tế.
- Chỉ yêu cầu bốn trường; commentary, tool calls/results và metadata không bắt buộc.
- Đã thêm nguyên văn phản hồi cuối vào **Interaction 07**.
- Đã ghi tương tác hiện tại thành **Interaction 08** trong [ai-audit.md](docs/audit/ai-audit.md), với thời gian quan sát thực tế được ghi rõ.

Kiểm tra đạt: tám Interaction, đúng bốn trường, không dùng bảng. Phản hồi cuối của Interaction 08 chưa được capture tại thời điểm ghi file.

Không tạo audit riêng, sửa scripts/reports/SUT, commit, push hoặc triển khai FR-15.
````

---

## Interaction 09

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 17:39:29 (UTC+7)

**User Prompt:**

````text
# Tinh gọn AI Audit Report

Sử dụng $ai-audit-logging và chỉnh sửa trực tiếp docs/audit/ai-audit.md.



Hiện tại AI Audit Report chứa quá nhiều nội dung giải thích không cần thiết. Tôi muốn báo cáo đơn giản, dễ đọc và chỉ tập trung vào đúng bốn trường thông tin của đề bài.

## 1. Loại bỏ nội dung dư thừa

Xóa các đoạn chú thích do quá trình ghi audit bổ sung, bao gồm:

- Các đoạn giải thích PARTIAL, complete transcript, commentary, tool calls/results và metadata.
- Các câu như "Nguyên văn prompt trong capture", "Nguyên văn file capture output hiện có", "Phản hồi cuối nguyên văn hiện thấy trong ngữ cảnh cuộc trò chuyện này".
- Các đoạn giải thích về việc export lịch sử hội thoại.
- Các đoạn commentary thông báo AI chuẩn bị thực hiện công việc.
- Các ghi chú cập nhật, giải thích quá trình hợp nhất audit và thông tin trùng lặp.
- Các đường dẫn capture dư thừa khi nội dung đã được lưu trực tiếp trong báo cáo.
- Các dòng trống dư thừa ngoài nội dung prompt và output nguyên bản.

Chỉ loại bỏ phần chú thích được thêm trong quá trình ghi audit. Không chỉnh sửa nội dung prompt hoặc phản hồi cuối thực tế của các tương tác trước đó.

## 2. Chuẩn hóa bốn trường thông tin

Mỗi Interaction chỉ trình bày theo định dạng:

## Interaction 01

**AI Tool Name:** Codex



**Date and Time:** YYYY-MM-DD HH:mm:ss (UTC+7)



**User Prompt:**



Nội dung prompt nguyên bản.



**AI Output:**



Nội dung phản hồi cuối thực tế của AI.

---

Đối với Date and Time, sử dụng thời gian quan sát thực tế hiện có, bỏ phần mili giây và các đoạn giải thích dài. Ghi một chú thích chung ở đầu báo cáo rằng thời gian được ghi nhận trong quá trình tương tác, thay vì lặp lại ở từng Interaction.



Đối với AI Output, ưu tiên phản hồi cuối nguyên bản và các đường dẫn artifact cần thiết.



Nếu thực sự chưa có phản hồi cuối, chỉ ghi một dòng ngắn: "[Chưa ghi nhận phản hồi cuối.]"



Không tự tạo nội dung còn thiếu.

## 3. Cập nhật quy tắc ghi audit về sau

Cập nhật SKILL.md, audit-entry template, capture-procedure.md và quy định liên quan trong AGENTS.md để áp dụng định dạng tinh gọn trên.



Từ những tương tác tiếp theo:

- Chỉ ghi đúng bốn trường thông tin.
- Không ghi commentary mở đầu, tool logs hoặc giải thích quá trình capture.
- Không lặp lại các cảnh báo về transcript hoặc metadata.
- Ghi thêm Interaction mới vào cuối docs/audit/ai-audit.md.
- Khi có phản hồi cuối còn thiếu, bổ sung trực tiếp vào Interaction tương ứng.
- Không tạo thêm file audit riêng cho từng phase.

## 4. Kiểm tra sau chỉnh sửa

- Giữ đầy đủ các Interaction hiện có.
- Giữ nguyên prompt và phản hồi cuối thực tế.
- Bổ sung phản hồi cuối của Interaction 08 nếu có thể truy cập.
- Ghi nhận tương tác hiện tại theo định dạng mới.
- Giữ nguyên các capture và bằng chứng đã có.

Không tạo script hoặc tài liệu phụ chỉ để thực hiện việc tinh gọn này. Không sửa automation scripts, HTML reports, bug reports hoặc source SUT.



Không tự commit, push hoặc triển khai FR-15.



Sau khi hoàn thành, chỉ cần trả lời ngắn gọn những nội dung đã chỉnh sửa.
````

**AI Output:**
````
Đã tinh gọn docs/audit/ai-audit.md, giữ nguyên prompt và phản hồi cuối thực tế; chuẩn hóa thời gian UTC+7, bổ sung phản hồi cuối Interaction 08 và ghi Interaction 09.

Đã cập nhật Skill, template, hướng dẫn capture và AGENTS.md. Kiểm tra đủ chín Interaction, mỗi mục đúng bốn trường.

Captures, bằng chứng, scripts, reports, bug reports và source SUT giữ nguyên. Không tạo file phụ, commit hoặc push.
````

## Interaction 10

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 18:02:00 (UTC+7)

**User Prompt:**

````text
# Phase 05 – Automation FR-15: Từ thiết kế đến Human Review

Đọc AGENTS.md và sử dụng hai Agent Skills hiện có:

- $web-automation-testing
- $ai-audit-logging

Đọc SRS trong eshop-sut/README.md và các báo cáo:

- docs/workflow/02-sut-analysis.md
- docs/workflow/03-setup.md
- docs/workflow/04-fr04.md

Tôi xác nhận FR-04 đã hoàn thành và cho phép chuyển sang FR-15 – Product Management CRUD.



Thực hiện liên tục các bước dưới đây, chỉ dừng tại Human Review.

## Bước 1 – Phân tích yêu cầu và giao diện

- Đọc lại yêu cầu FR-15 trong SRS.
- Kiểm tra SUT đang hoạt động.
- Quan sát Admin Web UI thực tế để xác minh selectors và luồng thao tác.
- Xác định điều kiện tiên quyết, cách chuẩn bị và cleanup dữ liệu sản phẩm.
- Phân biệt yêu cầu SRS với hành vi hiện tại của implementation.

Không restart backend nếu không cần thiết vì startup sẽ reset database.

## Bước 2 – Thiết kế test cases

Thiết kế tối thiểu 12 test cases khác nhau có thể automation thông qua Admin Web UI.



Tập trung vào các yêu cầu FR-15:

- Thêm sản phẩm.
- Xem danh sách và thông tin sản phẩm.
- Chỉnh sửa sản phẩm.
- Xóa sản phẩm.
- Tên sản phẩm bắt buộc và tối đa 255 ký tự.
- Giá sản phẩm bắt buộc và lớn hơn 0.
- Danh mục bắt buộc và thuộc danh sách danh mục có sẵn.
- Chỉnh sửa một sản phẩm không làm thay đổi sản phẩm khác.

Sử dụng Positive, Negative và Edge cases khi phù hợp.



Mỗi test case có ID, mục tiêu, điều kiện tiên quyết, test data, các bước thực hiện và Expected Result.



Không tự bổ sung business rules ngoài SRS. Không thiết kế test cases chỉ dựa trên các lỗi đã phát hiện trong source code.

## Bước 3 – Chuẩn bị test data

- Tạo file JSON riêng trong test-data/.
- Liên kết input và Expected Result với Test Case ID.
- Không hardcode bộ test data trong automation scripts.
- Sử dụng dữ liệu sản phẩm độc lập giữa các test case.
- Không phụ thuộc thứ tự chạy.
- Chỉ cleanup dữ liệu do automation tạo ra.

Có thể sử dụng API để setup, đọc trạng thái lưu và cleanup. Các hành động nghiệp vụ cần kiểm thử phải thực hiện thông qua Admin Web UI.

## Bước 4 – Sinh automation scripts

Sử dụng JavaScript, Playwright Test và cấu trúc hiện tại.

- Đặt scripts trong tests/FR-15/.
- Triển khai toàn bộ test cases đã thiết kế.
- Sử dụng external JSON test data.
- Áp dụng ít nhất ba assertion patterns khác nhau phù hợp.
- Ưu tiên selectors ổn định và auto-wait.
- Chỉ tạo Page Object hoặc fixture khi thực sự cần thiết.
- Không dùng fixed sleep.
- Xử lý native dialog nếu xuất hiện, không bắt buộc loại dialog nếu SRS không quy định.
- Đảm bảo thao tác ghi hoàn tất trước khi kiểm tra dữ liệu.
- Phân biệt trạng thái UI ngay sau thao tác với dữ liệu thực sự được lưu.
- Kiểm tra việc chỉnh sửa sản phẩm không ảnh hưởng đến sản phẩm khác.
- Áp dụng kinh nghiệm FR-04 để tránh false positive, false negative và lộ thông tin nhạy cảm trong reports.

Không thay đổi Expected Result để phù hợp với hành vi sai của SUT.



Không mở rộng sang FR-16, CSV import hoặc API security testing.

## Bước 5 – AI Self-review

Kiểm tra:

- Số lượng và mức độ bao phủ test cases.
- Sự tương ứng giữa SRS, test cases, JSON và scripts.
- Tính chính xác của Expected Result.
- Selectors và assertion patterns.
- Đồng bộ thao tác bất đồng bộ.
- Setup và cleanup dữ liệu.
- Tính độc lập giữa các test case.

Kiểm tra syntax và sử dụng Playwright --list để xác minh test cases được nhận diện trên ba browser.



Giữ lại phiên bản script ban đầu và diff nếu có chỉnh sửa thực tế trong quá trình AI Self-review.



Không coi AI Self-review là Human Review.



Đề xuất các mốc Git commit có ý nghĩa dựa trên thay đổi test scripts thực tế. Hiện repository đã có 2/8 commit hợp lệ. Mục tiêu FR-15 có ba commit hợp lệ nếu có đủ thay đổi thực chất.



Không tự commit hoặc tạo thay đổi hình thức chỉ để tăng số lượng commit.

## Bước 6 – Chuẩn bị kết quả

Ghi báo cáo vào:



docs/workflow/05-fr15.md



Bao gồm:

- Yêu cầu FR-15 được kiểm thử.
- Danh sách test cases.
- External JSON test data.
- Automation scripts.
- Assertion patterns.
- Kết quả AI Self-review.
- Những hạn chế hoặc nội dung cần Human Review.

Ghi thêm tương tác hiện tại vào docs/audit/ai-audit.md theo Skill AI Audit đã được tinh gọn.



Chỉ sử dụng bốn trường:

- AI Tool Name
- Date and Time
- User Prompt
- AI Output

Không tạo file audit riêng theo phase. Không bổ sung commentary, tool logs hoặc các đoạn giải thích dài về capture.

## Giới hạn

- Chỉ thực hiện FR-15.
- Không sửa source EShop.
- Không sửa automation FR-04 hoặc kết quả đã có.
- Không bổ sung framework hoặc dependency không cần thiết.
- Chưa thực thi bộ test nghiệp vụ FR-15.
- Không tạo HTML reports hoặc kết quả Pass/Fail giả.
- Không tạo bug report hoặc GitHub Issue khi chưa xác minh lỗi.
- Không tự xác nhận Human Review.
- Không tự commit hoặc push.
- Không triển khai FR-10.

Sau khi hoàn thành, tóm tắt kết quả thực tế, liệt kê các file đã tạo/sửa và dừng tại PENDING_HUMAN_REVIEW.
````

**AI Output:**

````text
Hoàn tất thiết kế và triển khai **17 case FR-15**. Syntax hợp lệ; `--list` nhận **51 mục trên ba browser**. **Chưa chạy test nghiệp vụ**, chưa có Pass/Fail hoặc HTML report FR-15.

[Báo cáo FR-15](E:/KiemThu/HW04/docs/workflow/05-fr15.md) có test cases, traceability, AI Self-review, hạn chế và ba mốc commit đề xuất.

Các file tạo:

- `tests/FR-15/crud.spec.js`
- `tests/FR-15/create-validation.spec.js`
- `tests/FR-15/edit-validation.spec.js`
- `test-data/fr15-products.json`
- `fixtures/fr15.fixture.js`
- `pages/AdminProductsPage.js`
- `docs/workflow/05-fr15.md`
- `docs/workflow/05-fr15-self-review.diff`
- `docs/reviews/phase-05-fr15.md`
- `docs/reviews/phase-05-discovery.txt`
- Sáu snapshot ban đầu trong `docs/audit/captures/phase-05-initial/`.

Đã sửa `README.md` và thêm Interaction 10 vào `docs/audit/ai-audit.md`.

SUT đã được khởi chạy sau backup SQLite vì các service ban đầu đều dừng. Backup và logs nằm trong `evidence/backups/`, `tmp/fr15/`; sản phẩm/danh mục hiện tại khớp backup.

Điểm cần review: UI không cho chọn danh mục rỗng nên chưa kiểm chứng submit thiếu danh mục; setup/cleanup và scripts mới chưa được xác minh bằng thực thi nghiệp vụ.

Không sửa FR-04, reports hoặc code SUT; không commit, push hay triển khai FR-10.

**PENDING_HUMAN_REVIEW**.
````

---

## Interaction 11

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 18:19:22 (UTC+7)

**User Prompt:**

````text
# Phase 05 – Chỉnh sửa, thực thi và hoàn thành FR-15

Đọc AGENTS.md và sử dụng hai Agent Skills:

- $web-automation-testing
- $ai-audit-logging

Đọc docs/workflow/05-fr15.md và toàn bộ automation FR-15 hiện tại.

Các file đã được ChatGPT hỗ trợ review. Giữ nguyên 17 test cases, input, Expected Result và cấu trúc ba spec hiện tại.

Tôi cho phép thực hiện liên tục các bước chỉnh sửa, thực thi và báo cáo kết quả FR-15.

## Bước 1 – Xử lý nhận xét review

1. Giữ nguyên fr15-products.json. Dữ liệu boundary 255/256 ký tự đã được kiểm tra và phù hợp với SRS.

2. Giữ nguyên cấu trúc ba spec, fixture và Page Object nếu không phát hiện vấn đề thực tế.

3. Review submitInvalidAttempt() trong fr15.fixture.js. Nếu UI không cho nhập đủ 256 ký tự, cần xác minh đây thực sự là giới hạn nhập của UI, không phải lỗi selector, thao tác fill hoặc lỗi automation. Không submit tên đã bị rút ngắn thành hợp lệ rồi kết luận SUT có lỗi.

4. Review write() trong AdminProductsPage.js. Đảm bảo thao tác ghi và cập nhật UI đã hoàn tất trước khi kiểm tra. Form reset chỉ là tín hiệu đồng bộ theo implementation, không phải Expected Result nghiệp vụ của SRS. Chỉ sửa nếu thực sự cần thiết.

5. FR15-014 phải phân biệt rõ:
   - Sản phẩm A được lưu đúng.
   - Sản phẩm B trên UI ngay sau khi sửa A.
   - Dữ liệu thực tế của B và các sản phẩm khác.
   - Trạng thái sau reload.

   Giữ soft assertions phù hợp để không làm mất cơ hội thu thập bằng chứng sau reload.

   Nếu UI của B bị thay đổi sai, chụp screenshot ngay trước reload và bổ sung screenshot sau reload để thể hiện sự khác biệt. Không chỉ dựa vào screenshot cuối test vì reload có thể làm mất dấu vết lỗi.

6. Xác minh fixture, API setup/oracle/cleanup, selector SVG và các cơ chế đồng bộ khi chạy thực tế. Chỉ cleanup sản phẩm synthetic thuộc test case.

7. Chấp nhận giới hạn FR15-013: UI không cung cấp lựa chọn danh mục rỗng hoặc không tồn tại. Không can thiệp DOM hoặc gọi invalid API để mở rộng phạm vi kiểm thử. Ghi nhận giới hạn này trong báo cáo.

Chỉ chỉnh sửa những vấn đề thực sự tồn tại. Ghi nhận thay đổi trước/sau và lý do sửa để phục vụ AI review và gap analysis.

Không tự xác nhận Human Review thay người dùng.

## Bước 2 – Thực thi automation

Kiểm tra SUT đang hoạt động. Không restart backend nếu không cần thiết vì startup sẽ reset database.

Kiểm tra syntax và test discovery sau chỉnh sửa.

Chạy toàn bộ 17 test cases trên ba browser:

npm.cmd run test:feature -- FR-15 chromium

npm.cmd run test:feature -- FR-15 firefox

npm.cmd run test:feature -- FR-15 webkit

Không dừng các lượt chạy tiếp theo chỉ vì một browser trả exit code khác 0 do test Fail.

Mỗi browser phải có HTML report riêng, hiển thị Run by: 23120274 và ISO timestamp thực tế.

## Bước 3 – Phân tích kết quả

Phân loại từng test case Fail:

- Lỗi SUT.
- Lỗi automation.
- Lỗi test data.
- Lỗi môi trường.
- Lỗi chưa xác định được.

Kiểm tra các test đã thực sự đi qua hành động nghiệp vụ hoặc cơ chế ngăn input hợp lệ với mục tiêu kiểm thử, không chỉ thất bại ở setup/cleanup.

Đặc biệt kiểm tra các trường hợp:

- Tên 256 ký tự.
- Giá rỗng, bằng 0 và giá âm.
- Chỉnh sửa sản phẩm A làm thay đổi tên sản phẩm B trên UI.
- Sự khác biệt giữa dữ liệu trên UI và dữ liệu thực sự được lưu.

Không kết luận bug trước khi có kết quả thực tế.

Nếu phát hiện lỗi automation, chỉnh sửa và chạy lại các test bị ảnh hưởng. Nếu thay đổi ảnh hưởng đến kết quả trước đó, chạy lại toàn bộ feature trên cả ba browser.

Giữ bằng chứng các lượt chạy thực tế và xác định rõ ba HTML reports chính thức.

Kiểm tra cleanup sau mỗi test case và xác nhận không còn sản phẩm synthetic do FR-15 tạo ra. Không xóa hoặc sửa dữ liệu ngoài phạm vi test.

## Bước 4 – Bug reporting

Đối với các lỗi SUT đã tái hiện thành công:

- Tạo bug report Markdown trong docs/bugs/.
- Đặt Bug ID theo FR15-BUG-001, FR15-BUG-002,...
- Có mô tả, severity đề xuất, Steps to Reproduce, Expected Result, Actual Result.
- Liên kết test case IDs, browser bị ảnh hưởng và screenshot evidence.
- Gom các test case Fail do cùng nguyên nhân gốc vào một bug phù hợp.
- Lưu screenshot thực tế trước/sau thao tác hoặc trước/sau reload khi phù hợp.
- Không tạo bug trùng lặp chỉ vì xuất hiện trên nhiều browser.

Phân biệt lỗi UI với lỗi persistence. Không kết luận database bị thay đổi sai nếu chỉ có trạng thái UI bị sai.

Chưa tạo GitHub Issues. Chuẩn bị bug report và screenshot để tôi review trước khi đăng.

## Bước 5 – Tổng hợp kết quả

Cập nhật docs/workflow/05-fr15.md với:

- Nội dung review và các chỉnh sửa thực tế.
- Kết quả từng test case trên ba browser.
- Tổng số test cases automated, executed, passed và failed.
- Đường dẫn ba HTML reports chính thức.
- Danh sách bug đã xác minh.
- Những giới hạn kiểm thử và các yêu cầu chưa xác minh được.
- Những thiếu sót hoặc lỗi AI trong quá trình sinh scripts và cách chỉnh sửa.

Cập nhật README.md với số liệu FR-15 thực tế.

Mở HTML reports để xác nhận MSSV và ISO timestamp thực sự hiển thị.

Kiểm tra reports, screenshot và logs để tránh công khai token, mật khẩu hoặc thông tin nhạy cảm.

Ghi thêm tương tác hiện tại vào docs/audit/ai-audit.md theo định dạng tinh gọn đã thống nhất, chỉ gồm bốn trường:

- AI Tool Name
- Date and Time
- User Prompt
- AI Output

Không tạo file audit riêng, không ghi commentary/tool logs hoặc các đoạn giải thích dài về capture.

## Giới hạn

- Chỉ thực hiện FR-15.
- Không sửa source EShop.
- Không sửa automation hoặc reports FR-04.
- Không thay đổi Expected Result để ép Pass.
- Không tạo bằng chứng giả.
- Không tự xác nhận Human Review.
- Không tự tạo GitHub Issues.
- Không tự commit hoặc push.
- Không triển khai FR-10.
- Không thêm framework, dependencies hoặc công việc ngoài yêu cầu đề bài.

Sau khi hoàn thành, tóm tắt kết quả thực tế, danh sách bugs, đường dẫn ba HTML reports chính thức và các file tạo/sửa.

Nếu có chỉnh sửa test scripts thực chất sau review, đề xuất Git commit tương ứng.

Dừng lại để tôi review lần cuối FR-15.
````

**AI Output:**

````text
Đã hoàn tất FR-15 và dừng tại **PENDING_HUMAN_REVIEW**.

| Browser | Pass | Fail |
|---|---:|---:|
| Chromium | 9 | 8 |
| Firefox | 9 | 8 |
| WebKit | 9 | 8 |
| **51 lượt chính thức** | **27** | **24** |

Ba HTML reports đã xác minh MSSV và ISO timestamp:

- [Chromium](E:/KiemThu/HW04/reports/chromium/FR-15/2026-12-12T11-24-40-548Z-cd0c2d83-50a0-46b5-adfb-9427f3e21dd6/index.html)
- [Firefox](E:/KiemThu/HW04/reports/firefox/FR-15/2026-12-12T11-25-50-431Z-39e685b3-d704-418c-8507-2ac267c35769/index.html)
- [WebKit](E:/KiemThu/HW04/reports/webkit/FR-15/2026-12-12T11-27-48-690Z-64673e55-8847-468b-ab8b-b1ab21f5d0c1/index.html)

Ba bug đã tái hiện, severity **Major đề xuất**, chưa tạo Issue:

- [FR15-BUG-001](E:/KiemThu/HW04/docs/bugs/FR15-BUG-001.md): lưu tên vượt 255 ký tự.
- [FR15-BUG-002](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002.md): lưu giá rỗng/0/âm.
- [FR15-BUG-003](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003.md): UI hiển thị sai sau sửa; dữ liệu B vẫn đúng, reload khôi phục hiển thị.

Đã sửa fixture, Page Object và ba spec; cập nhật README, workflow, review và audit. Đã tạo bug reports, screenshots, kết quả JSON, diff và snapshots. Xem [báo cáo đầy đủ](E:/KiemThu/HW04/docs/workflow/05-fr15.md) và [danh sách file tạo/sửa](E:/KiemThu/HW04/docs/workflow/05-fr15-execution-files.txt).

Không còn sản phẩm synthetic. JSON, FR-04 và code SUT giữ nguyên. Không commit, push hoặc triển khai FR-10.

Commit đề xuất: `test(fr15): fix product cell locators and retain save reload evidence`.
````


## Interaction 12

**AI Tool Name:** Codex

**Date and Time:** 2026-12-12 23:44:46 (UTC+7)

**User Prompt:**

````text
# Bổ sung screenshot evidence cho FR-15

Sử dụng $web-automation-testing và $ai-audit-logging.



Tôi đã Human Review screenshot evidence của FR15-BUG-001 và FR15-BUG-002 và nhận thấy các ảnh after-submit hiện tại chưa đủ thuyết phục.



Ảnh chỉ thể hiện form đã reset, không nhìn thấy sản phẩm không hợp lệ vừa được lưu trong bảng sản phẩm.

## Yêu cầu

Tái hiện riêng các test cases:

- FR15-007: Thêm tên 256 ký tự.
- FR15-017: Sửa tên thành 256 ký tự.
- FR15-008: Thêm với giá rỗng.
- FR15-009: Thêm với giá 0.
- FR15-010: Thêm với giá -1.
- FR15-016: Sửa giá thành 0.

Chỉ cần tái hiện trên Chromium để bổ sung bằng chứng.



Đối với mỗi case:

1. Chụp ảnh trước submit thể hiện input không hợp lệ.
2. Thực hiện thao tác lưu qua Admin Web UI.
3. Xác minh dữ liệu thực sự được lưu.
4. Cuộn bảng sản phẩm đến đúng row vừa thêm hoặc vừa sửa.
5. Chụp screenshot thể hiện rõ sản phẩm và giá trị không hợp lệ trong danh sách.
6. Reload trang, tìm lại sản phẩm và chụp screenshot chứng minh dữ liệu không hợp lệ vẫn tồn tại.
7. Đối với tên 256 ký tự, bổ sung bằng chứng assertion hoặc dữ liệu thực tế xác nhận độ dài tên vì screenshot UI khó thể hiện chính xác số ký tự.
8. Cleanup dữ liệu synthetic sau khi hoàn thành.

Lưu ảnh bổ sung vào thư mục bug tương ứng hiện có trong docs/bugs/.



Giữ nguyên ảnh gốc và cập nhật bug report Markdown để liên kết bằng chứng mới.



Kiểm tra trực tiếp từng ảnh sau khi chụp để bảo đảm sản phẩm cần chứng minh thực sự xuất hiện trong khung hình.

## Giới hạn

- Không sửa source EShop.
- Không thay đổi 17 test cases hoặc Expected Result.
- Không chạy lại toàn bộ matrix.
- Không ghi đè ba HTML reports chính thức.
- Không cộng lượt chạy bổ sung evidence vào kết quả chính thức 51 lượt.
- Không chỉnh sửa FR15-BUG-003.
- Không tạo screenshot giả hoặc chỉnh sửa ảnh để làm sai lệch bằng chứng.
- Không tự commit, push hoặc cập nhật GitHub Issues.
- Ghi thêm tương tác vào ai-audit.md theo đúng bốn trường đã thống nhất.

Hoàn thành việc bổ sung bằng chứng, liệt kê đường dẫn ảnh mới và dừng để tôi review.
````

**AI Output:**

````text
Đã bổ sung và mở kiểm tra trực tiếp **18 ảnh** trên Chromium:

| Case | Trước submit | Row sau submit | Row sau reload |
|---|---|---|---|
| FR15-007 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-001/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-007-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-001/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-007-after-submit-row.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-001/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-007-after-reload-row.png) |
| FR15-017 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-001/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-017-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-001/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-017-after-submit-row.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-001/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-017-after-reload-row.png) |
| FR15-008 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-008-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-008-after-submit-row.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-008-after-reload-row.png) |
| FR15-009 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-009-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-009-after-submit-row.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-009-after-reload-row.png) |
| FR15-010 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-010-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-010-after-submit-row.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-010-after-reload-row.png) |
| FR15-016 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-016-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-016-after-submit-row.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-002/row-evidence-2026-12-12T16-41-33-574Z-4d8fce34/FR15-016-after-reload-row.png) |

API xác nhận tên dài **256 ký tự** và các giá trị sai vẫn tồn tại sau reload; dữ liệu chi tiết đã được liên kết trong hai bug report.

**Riêng FR15-016:** sau submit, API đã lưu `0` nhưng UI còn hiển thị `125000`; ảnh sau reload thể hiện đúng row giá `0`. Bằng chứng giữ nguyên sự khác biệt này.

Đã cập nhật FR15-BUG-001/002 và AI Audit với đầy đủ output; cleanup xong toàn bộ sản phẩm synthetic của lượt này. Ảnh gốc, FR15-BUG-003 và kết quả chính thức **51 lượt** giữ nguyên. Không commit, push hoặc cập nhật Issues.

**PENDING_HUMAN_REVIEW**.
````

---

## Interaction 13

**AI Tool Name:** Codex

**Date and Time:** 2026-12-13 00:16:14 (UTC+7)

**User Prompt:**

````text
# Bổ sung screenshot evidence cho FR15-BUG-003

Sử dụng $web-automation-testing và $ai-audit-logging.



Sau khi Human Review, tôi nhận thấy screenshot evidence của FR15-BUG-003 vẫn chưa đầy đủ:

- FR15-003: ảnh before-reload và after-reload chưa hiển thị đúng row sản phẩm cần kiểm tra giá.
- FR15-014: thiếu ảnh thể hiện trạng thái ban đầu của cả hai sản phẩm A và B trong cùng lượt tái hiện. Các ảnh before-submit cũ có namespace khác với ảnh bổ sung trước/sau reload.
- Tên sản phẩm chứa UUID dài khiến việc đối chiếu bằng chứng khó đọc.

Tái hiện riêng FR15-003 và FR15-014 trên Chromium để bổ sung bằng chứng.

## 1. FR15-003

Chụp đầy đủ các mốc trong cùng một lượt tái hiện:

- Before edit: hiển thị sản phẩm A với giá ban đầu 125000.
- Before submit: hiển thị form đã nhập giá mới 225000.
- After submit, before reload: cuộn đến đúng row A, chứng minh UI vẫn hiển thị giá cũ 125000.
- After reload: hiển thị đúng row A với giá mới 225000.

Đọc API sau submit để xác nhận giá thực sự đã được cập nhật thành 225000 trước khi reload.

## 2. FR15-014

Chụp đầy đủ các mốc trong cùng một lượt tái hiện:

- Before edit: hiển thị cả A và B với tên khác nhau, giá lần lượt 125000 và 175000.
- Before submit: hiển thị form sửa tên A và giá mới 135000.
- After submit, before reload: hiển thị đồng thời A và B, chứng minh tên B bị đổi sai thành tên mới của A và giá A vẫn là 125000.
- After reload: hiển thị đồng thời A và B, chứng minh giá A đã hiển thị đúng 135000 và tên B trở về giá trị ban đầu.

Đọc API trước và sau thao tác để xác minh A được lưu đúng, B và các sản phẩm khác giữ nguyên.

## 3. Yêu cầu bằng chứng

- Ưu tiên sử dụng dữ liệu và automation hiện tại.
- Nếu cần dữ liệu riêng dễ đọc cho lượt tái hiện bổ sung, sử dụng tên sản phẩm A/B ngắn gọn, dễ phân biệt, vẫn có định danh riêng phục vụ cleanup. Ghi rõ đây là dữ liệu tái hiện bổ sung, không thay đổi JSON hoặc test cases chính thức.
- Đảm bảo các ảnh trước/sau của mỗi case thuộc cùng một lượt tái hiện và cùng sản phẩm.
- Cuộn đến đúng row trước khi chụp ảnh.
- Mở và kiểm tra trực tiếp từng screenshot sau khi chụp.
- Lưu observations.json chứa Expected Result, UI state, API state và kết quả cleanup.
- Giữ nguyên toàn bộ ảnh cũ.
- Lưu bằng chứng mới trong thư mục FR15-BUG-003 hiện có.
- Cập nhật FR15-BUG-003.md để dẫn đến bằng chứng mới.

## Giới hạn

- Không sửa source SUT.
- Không thay đổi automation scripts chính thức, JSON hoặc Expected Result.
- Không chạy lại toàn bộ matrix FR-15.
- Không sửa ba HTML reports chính thức.
- Không cộng lượt tái hiện bổ sung vào 51 lượt thực thi chính thức.
- Không chỉnh sửa BUG-001 và BUG-002.
- Không tạo ảnh giả hoặc chỉnh sửa ảnh làm sai lệch bằng chứng.
- Cleanup toàn bộ dữ liệu synthetic sau khi tái hiện.
- Không tự commit, push hoặc cập nhật GitHub Issues.
- Ghi tương tác hiện tại vào ai-audit.md theo định dạng bốn trường đã thống nhất.

Sau khi hoàn thành, liệt kê ảnh mới và kết quả xác minh, rồi dừng để tôi review.
````

````text
Kiểm tra bản backup SQLite vừa tạo bằng PRAGMA integrity_check và xác nhận backup chứa đầy đủ 6 sản phẩm, 4 danh mục, người dùng và đơn hàng hiện tại.

Nếu backup hợp lệ, tôi cho phép khởi động backend và reset database để tiếp tục bổ sung evidence FR15-BUG-003.

Giữ nguyên bản backup, không commit hoặc push database lên GitHub. Chỉ thực hiện công việc bổ sung evidence đã yêu cầu, không chạy lại toàn bộ FR-15.
````

**AI Output:**

````text
Đã bổ sung và kiểm tra trực tiếp đủ **8 ảnh**, mỗi case giữ cùng sản phẩm trong cả bốn mốc:

| Case | Before edit | Before submit | Sau submit, trước reload | Sau reload |
|---|---|---|---|---|
| FR15-003 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-11-39-253Z-5bd50c55/FR15-003-before-edit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-11-39-253Z-5bd50c55/FR15-003-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-11-39-253Z-5bd50c55/FR15-003-after-submit-before-reload.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-11-39-253Z-5bd50c55/FR15-003-after-reload.png) |
| FR15-014 | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-12-41-432Z-7ab200c0/FR15-014-before-edit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-12-41-432Z-7ab200c0/FR15-014-before-submit.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-12-41-432Z-7ab200c0/FR15-014-after-submit-before-reload.png) | [Ảnh](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/clear-ab-evidence-2026-12-12T17-12-41-432Z-7ab200c0/FR15-014-after-reload.png) |

Kết quả xác minh:

- **FR15-003:** API đã lưu `225000` trước reload; đúng row A vẫn hiển thị `125000`, sau reload là `225000`.
- **FR15-014:** A/B ban đầu có tên khác nhau, giá `125000`/`175000`. Sau submit, UI đổi sai tên B và giữ giá cũ của A; API A đã là `135000`, B và các sản phẩm khác không đổi. Sau reload, A hiển thị `135000`, tên B khôi phục.

Đã cập nhật [FR15-BUG-003.md](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003.md) và [observations.json](E:/KiemThu/HW04/docs/bugs/FR15-BUG-003/reviewed-ab-evidence-2026-12-12T17-12-41-432Z-7ab200c0/observations.json) với Expected Result, UI/API state và cleanup.

Backup có `integrity_check = ok`, đủ **6 sản phẩm, 4 danh mục, 2 người dùng, 0 đơn hàng**, khớp toàn bộ dữ liệu trước startup và vẫn giữ nguyên. Backend đã startup/reset theo quyền bạn cấp; cleanup giữ nguyên năm sản phẩm baseline sau reset.

Ảnh cũ, BUG-001/002, scripts/JSON và ba reports chính thức giữ nguyên; không cộng vào 51 lượt. AI Audit đã ghi đầy đủ prompt/output. Không commit, push hoặc cập nhật Issues.

**PENDING_HUMAN_REVIEW**.
````

---

## Interaction 14

**AI Tool Name:** Codex

**Date and Time:** 2026-12-13 00:39:34 (UTC+7)

**User Prompt:**

````text
# Hoàn tất FR-15

Sử dụng $web-automation-testing và $ai-audit-logging.



Tôi xác nhận Human Review cuối FR-15 với các quyết định:

- Chấp nhận 17 test cases, JSON test data và Expected Result.
- Chấp nhận các chỉnh sửa automation sau review.
- Chấp nhận kết quả chính thức 51 lượt thực thi, gồm 27 Pass, 24 Fail, 0 Skip.
- Chấp nhận FR15-BUG-001, FR15-BUG-002 và FR15-BUG-003 với severity Major.
- Chấp nhận screenshot evidence đã được bổ sung sau Human Review.
- Chấp nhận giới hạn kiểm thử category rỗng/nonexistent qua UI của FR15-013.
- Chấp nhận ba HTML reports chính thức sau khi kiểm tra MSSV và ISO timestamp.

Các GitHub Issues đã được tạo:

- FR15-BUG-001: [https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/2](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/2)
- FR15-BUG-002: [https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/3](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/3)
- FR15-BUG-003: [https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/4](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/4)

## Yêu cầu

1. Kiểm tra các URL Issue tương ứng đúng Bug ID, nội dung và screenshot evidence mới nhất.
2. Cập nhật Human Review FR-15 thành ACCEPTED theo đúng các quyết định tôi xác nhận.
3. Cập nhật README.md, docs/workflow/05-fr15.md, docs/reviews/phase-05-fr15.md và ba bug report với URL Issue, trạng thái bug và kết quả Human Review.
4. Ghi nhận các thiếu sót AI thực tế để phục vụ AI Critique cuối bài:
   - Locator cell bị trùng accessible name, gây lỗi automation trong lượt chạy đầu.
   - Screenshot ban đầu chưa hiển thị đúng sản phẩm cần chứng minh.
   - Evidence FR15-BUG-003 thiếu trạng thái trước chỉnh sửa và chưa đủ rõ để đối chiếu.
   - Người dùng đã review và yêu cầu bổ sung bằng chứng.
5. Giữ nguyên kết quả chính thức 51 lượt. Không cộng các lượt tái hiện bổ sung evidence vào kết quả chính thức.
6. Kiểm tra đủ deliverables FR-15 và các đường dẫn evidence/report.
7. Cập nhật tiến độ tổng thể:
   - FR-04: 14 cases, 42 lượt, 18 Pass, 24 Fail, 1 bug.
   - FR-15: 17 cases, 51 lượt, 27 Pass, 24 Fail, 3 bugs.
   - Tổng: 31 cases, 93 lượt, 45 Pass, 48 Fail, 4 bugs, 6 HTML reports chính thức.
   - 6 commit test scripts hợp lệ.
8. Ghi tương tác hiện tại vào docs/audit/ai-audit.md theo đúng bốn trường và quy tắc ghi phản hồi cuối trước khi gửi đã thống nhất.

## Giới hạn

- Không chạy lại test.
- Không chụp thêm screenshot.
- Không sửa automation scripts, JSON hoặc HTML reports.
- Không sửa source SUT.
- Không tạo GitHub Issue mới.
- Không đánh dấu bug đã được sửa.
- Không tạo thêm tài liệu không cần thiết.
- Không tự commit hoặc push.
- Chưa triển khai FR-10.

Hoàn tất FR-15, trả lời ngắn gọn các file đã cập nhật và những vấn đề còn thiếu nếu có.
````

**AI Output:**

````text
FR-15 đã hoàn tất, Human Review **ACCEPTED**. Issues [#2](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/2), [#3](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/3), [#4](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/4) đúng nội dung và 26 ảnh evidence mới nhất, đều **Open – chưa sửa**.

Đã cập nhật **7 file**:

- `README.md`
- `docs/workflow/05-fr15.md`
- `docs/reviews/phase-05-fr15.md`
- `docs/bugs/FR15-BUG-001.md`, `FR15-BUG-002.md`, `FR15-BUG-003.md`
- `docs/audit/ai-audit.md` — đầy đủ prompt/output.

Tổng hiện tại: **31 cases, 93 lượt, 45 Pass, 48 Fail, 4 bugs, 6 HTML reports chính thức và 6 commit test scripts hợp lệ**.

Không thiếu deliverable FR-15 trong phạm vi đã xác nhận. Không chạy lại test, chụp thêm ảnh, sửa artifacts kiểm thử, commit/push hoặc triển khai FR-10.
````

---

## Interaction 15

**AI Tool Name:** Codex

**Date and Time:** 2026-12-13 15:29:13 (UTC+7)

**User Prompt:**

````````text
# Phase 06 – Automation FR-10: Từ thiết kế đến Human Review

Đọc AGENTS.md và sử dụng hai Agent Skills hiện có:

- $web-automation-testing
- $ai-audit-logging

Đọc SRS trong eshop-sut/README.md và các báo cáo:

- docs/workflow/02-sut-analysis.md
- docs/workflow/03-setup.md
- docs/workflow/04-fr04.md
- docs/workflow/05-fr15.md

Tôi xác nhận FR-04 và FR-15 đã hoàn thành. Cho phép chuyển sang FR-10 – Order State Machine.

Thực hiện liên tục các bước dưới đây, chỉ dừng tại Human Review.

## Bước 1 – Phân tích yêu cầu và giao diện

- Đọc lại toàn bộ yêu cầu FR-10 trong SRS, bao gồm sơ đồ chuyển đổi trạng thái.
- Phân biệt yêu cầu SRS với hành vi implementation.
- Kiểm tra Backend, Web Frontend và Admin Frontend đang hoạt động.
- Nếu cần khởi động backend, kiểm tra và backup SQLite trước vì startup sẽ reset database. Nếu việc reset có nguy cơ làm mất dữ liệu người dùng, hỏi tôi trước.
- Quan sát giao diện lịch sử đơn hàng của người dùng và trang quản lý đơn hàng của admin.
- Xác minh selectors, quyền thao tác và các nút chuyển đổi trạng thái.
- Xác định cách tạo đơn hàng kiểm thử và cleanup dữ liệu độc lập.

Nếu SRS có mâu thuẫn về quyền admin hủy đơn Shipping, không tự suy diễn Expected Result. Ghi nhận giới hạn và tránh thiết kế case có oracle không rõ ràng.

## Bước 2 – Thiết kế test cases

Thiết kế tối thiểu 12 test cases khác nhau cho FR-10, có thể automation thông qua Web UI.

Tập trung vào:

- Pending sang Confirmed.
- Confirmed sang Shipping.
- Shipping sang Delivered.
- Người dùng hủy đơn Pending hoặc Confirmed theo SRS.
- Admin hủy đơn theo các trạng thái được SRS cho phép.
- Ngăn người dùng hủy đơn Shipping hoặc Delivered.
- Ngăn chuyển đổi trạng thái không hợp lệ.
- Bảo đảm trạng thái Delivered và Canceled là trạng thái kết thúc theo SRS.
- Trạng thái đơn hàng nhất quán giữa giao diện người dùng, admin và dữ liệu lưu.
- Thao tác trên một đơn hàng không làm thay đổi đơn hàng khác nếu phù hợp với yêu cầu.

Kiểm chứng các nghi vấn đã ghi trong báo cáo phân tích SUT:

- Người dùng có thể hủy đơn Shipping.
- Admin có thể chuyển đơn Canceled thành Delivered.

Không thiết kế test cases chỉ dựa trên các nghi vấn lỗi implementation.

Mỗi test case có ID, mục tiêu, điều kiện tiên quyết, test data, các bước thực hiện và Expected Result.

Không thêm business rules ngoài SRS hoặc cố kiểm thử các chuyển đổi không có đường thao tác trên UI bằng cách sửa DOM.

## Bước 3 – Chuẩn bị test data

- Tạo JSON riêng trong test-data/.
- Lưu input, trạng thái ban đầu, trạng thái mong đợi và các dữ liệu cần thiết theo Test Case ID.
- Không hardcode bộ test data trong scripts.
- Mỗi test case sử dụng đơn hàng độc lập.
- Không phụ thuộc vào thứ tự thực thi test cases.
- Không sử dụng đơn hàng có sẵn làm đối tượng thay đổi.
- Chỉ cleanup dữ liệu do automation tạo ra.

Có thể dùng API để chuẩn bị điều kiện tiên quyết, tạo đơn hàng synthetic, đọc trạng thái lưu và cleanup nếu SUT hỗ trợ.

Các hành động chuyển đổi trạng thái cần kiểm thử phải thực hiện thông qua Web UI.

Không tạo endpoint mới hoặc sửa source SUT để hỗ trợ testing.

Nếu không thể cleanup an toàn bằng các cơ chế hiện có, báo lại cụ thể thay vì tự reset database hoặc xóa dữ liệu ngoài phạm vi.

## Bước 4 – Sinh automation scripts

Sử dụng Playwright Test, JavaScript và cấu trúc hiện tại.

- Đặt scripts trong tests/FR-10/.
- Triển khai toàn bộ test cases đã thiết kế.
- Sử dụng external JSON test data.
- Áp dụng ít nhất ba assertion patterns phù hợp.
- Sử dụng selectors ổn định và định danh đơn hàng rõ ràng.
- Tách browser context của admin và user khi cần.
- Đồng bộ request, phản hồi và cập nhật UI trước khi assertion.
- Xử lý native dialogs nếu xuất hiện.
- Không dùng fixed sleep.
- Kiểm tra trạng thái thực tế được lưu, không chỉ dựa vào thông báo thành công.
- Phân biệt lỗi hiển thị UI và lỗi persistence.
- Không thay đổi Expected Result để phù hợp với hành vi sai của SUT.
- Không để lộ mật khẩu, token hoặc authentication state trong public reports.

Áp dụng kinh nghiệm từ FR-04 và FR-15:

- Kiểm tra độ duy nhất của selectors, tránh strict-mode violation.
- Đảm bảo ảnh evidence hiển thị đúng đối tượng cần kiểm tra trong vùng cuộn.
- Khi cần chứng minh lỗi, lưu trạng thái trước thao tác, sau thao tác và sau reload trong cùng một lượt tái hiện.
- Không ghép screenshot từ các đơn hàng hoặc lượt chạy khác nhau thành cùng một kịch bản.
- Sử dụng định danh dễ đọc cho dữ liệu tái hiện evidence khi phù hợp.

Chưa thực thi bộ test nghiệp vụ ở bước này.

## Bước 5 – AI Self-review

Kiểm tra:

- Độ bao phủ các trạng thái và chuyển đổi trạng thái theo SRS.
- Sự tương ứng giữa test cases, JSON và scripts.
- Tính chính xác của Expected Result.
- Quyền thao tác của admin và user.
- Selectors và assertion patterns.
- Đồng bộ thao tác bất đồng bộ.
- Tính độc lập của các đơn hàng kiểm thử.
- Setup và cleanup.
- Những yêu cầu không thể automation qua Web UI và lý do.

Kiểm tra syntax và chạy Playwright --list để xác minh test cases được nhận diện trên ba browser.

Giữ bản script ban đầu và diff nếu có chỉnh sửa thực tế trong quá trình AI Self-review.

Không coi AI Self-review là Human Review.

Hiện đã có 6/8 commit test scripts hợp lệ. Đề xuất tối thiểu hai mốc commit FR-10 dựa trên thay đổi test scripts thực chất, không tạo commit hình thức.

## Bước 6 – Chuẩn bị kết quả

Ghi báo cáo vào:

docs/workflow/06-fr10.md

Bao gồm:

- Yêu cầu FR-10 được kiểm thử.
- Sơ đồ hoặc bảng chuyển đổi trạng thái.
- Danh sách test cases.
- Traceability giữa SRS, test cases và scripts.
- External JSON test data.
- Automation scripts và assertion patterns.
- Kết quả AI Self-review.
- Hạn chế và những nội dung cần Human Review.

Ghi tương tác hiện tại vào docs/audit/ai-audit.md theo Skill hiện có.

Chỉ sử dụng bốn trường:

- AI Tool Name
- Date and Time
- User Prompt
- AI Output

Ghi chính xác phản hồi cuối vào AI Output trước khi gửi phản hồi đó cho tôi. Không tạo thêm file audit riêng hoặc ghi commentary/tool logs.

## Giới hạn

- Chỉ thực hiện FR-10.
- Không sửa source EShop.
- Không sửa automation, JSON, reports hoặc bug reports của FR-04 và FR-15.
- Không bổ sung framework hoặc dependency không cần thiết.
- Chưa thực thi bộ test nghiệp vụ FR-10.
- Không tạo kết quả Pass/Fail, HTML reports hoặc bug evidence giả.
- Không tạo GitHub Issues khi chưa xác minh lỗi.
- Không tự xác nhận Human Review.
- Không tự commit hoặc push.
- Chưa tổng hợp bài nộp cuối cùng.

Sau khi hoàn thành, tóm tắt kết quả thực tế, liệt kê các file đã tạo/sửa và dừng tại PENDING_HUMAN_REVIEW.

<send_user_message_question_reply>
[{"questionItemId":"[\"request_user_input_async\",\"call_554d94e4ae7f444198fe3b5fe35243c4\",0]","question":"Cả ba service đang dừng. Backup SQLite đã integrity_check=ok, giữ 2 users, 3 categories, 5 products, 0 orders tại evidence/backups/database-before-phase06-20261213T080947Z.sqlite. Bạn có cho phép startup backend (sẽ reset DB) để quan sát UI Phase 06 không?","answer":"Cho phép startup/reset sau backup đã kiểm tra"},{"questionItemId":"[\"request_user_input_async\",\"call_554d94e4ae7f444198fe3b5fe35243c4\",1]","question":"Source không có API xóa order; DELETE user chỉ xóa users, không cascade orders. Bạn có cho phép cleanup bằng SQLite transaction chỉ với order ID + owner ID + marker synthetic đã đăng ký, rồi xóa đúng user synthetic, không reset DB/không chạm dữ liệu khác không? Cơ chế này sẽ được ghi rõ trong fixture và báo cáo; chưa chạy bộ test nghiệp vụ.","answer":"Cho phép SQLite cleanup có kiểm tra ownership như mô tả"}]
</send_user_message_question_reply>
````````

**AI Output:**

````````markdown
Đã hoàn thành Phase 06 FR-10, dừng tại **PENDING_HUMAN_REVIEW**.

- Thiết kế và triển khai **14 cases** với JSON riêng, setup/cleanup độc lập và kiểm tra UI/API.
- Syntax đạt; `--list` nhận **42 mục trên ba browser**. Chưa chạy bộ test nghiệp vụ, chưa tạo HTML reports.
- Đã quan sát UI Chromium và cleanup toàn bộ dữ liệu quan sát. Backup SQLite hợp lệ được giữ nguyên.

Các file tạo/sửa:

- `test-data/fr10-orders.json`.
- `tests/FR-10/`: `admin-transitions.spec.js`, `user-cancellation.spec.js`, `order-checks.js`.
- `fixtures/fr10.resources.js`, `fixtures/fr10.fixture.js`, `pages/OrdersPage.js`.
- [06-fr10.md](docs/workflow/06-fr10.md), `06-fr10-self-review.diff`, `06-fr10-ui-observation.json` trong `docs/workflow/`.
- `docs/reviews/phase-06-fr10.md`, `phase-06-discovery.txt`.
- Bảy bản đầu của JSON/scripts tại `docs/audit/captures/phase-06-initial/`.
- `README.md` và `docs/audit/ai-audit.md`, đã ghi prompt và đúng phản hồi cuối này.

Cần review: quyền admin hủy Shipping còn mâu thuẫn trong SRS nên chưa thiết kế case; các tình huống không có control chỉ kiểm chứng UI guard. Báo cáo có hai mốc commit đề xuất; chưa commit/push. FR-04, FR-15 và source SUT không thay đổi.
````````

---

## Interaction 16

**AI Tool Name:** Codex

**Date and Time:** 2026-12-13 15:53:50 (UTC+7)

**User Prompt:**

````````text
# Phase 06 – Review corrections, thực thi và báo cáo FR-10

Đọc AGENTS.md và sử dụng:

- $web-automation-testing
- $ai-audit-logging

Đọc docs/workflow/06-fr10.md và toàn bộ automation FR-10 hiện tại.

ChatGPT đã hỗ trợ review 10 file FR-10. Giữ nguyên 14 test cases, JSON input, Expected Result và cấu trúc hai spec hiện tại.

Tôi cho phép chỉnh sửa những vấn đề thực tế, thực thi automation và tổng hợp kết quả FR-10.

## Bước 1 – Xử lý nhận xét review

### SQLite cleanup

Review fr10.resources.js:

- Xác minh file SQLite được cleanup đúng là database của backend local đang chạy.
- Đọc source checkout, cancel, status update và schema để xác minh các bảng phụ thuộc, tồn kho, mã giảm giá hoặc tác động phụ khác nếu có.
- Nếu không có tác động phụ, chỉ ghi nhận kết quả phân tích, không thêm logic không cần thiết.
- Nếu có tác động phụ chưa được cleanup an toàn, báo lại trước khi thực thi.
- Giữ transaction, ownership validation, marker và rollback hiện tại.
- Kiểm tra dữ liệu ngoài phạm vi test được bảo toàn.
- Không reset database để cleanup.

### Assertions và synchronization

Review order-checks.js, OrdersPage.js và fixture:

- Trạng thái API thực tế chỉ được sử dụng làm tín hiệu đồng bộ, không thay thế Expected Result.
- Xác minh actor UI phản ánh đúng trạng thái mong đợi trước reload.
- Nếu UI stale hoặc trạng thái sai, vẫn thu thập evidence trước/sau reload.
- Kiểm tra owner ID và dữ liệu order khác không bị thay đổi ngoài phạm vi cần thiết.
- FR10-014 chỉ kết luận invariant sau khi chứng minh chuyển đổi A thành công.
- Xác minh selectors, request listeners, native dialogs và cleanup trong runtime.
- Không dùng fixed sleep.

Chỉ sửa các vấn đề thực sự tồn tại, không thiết kế lại framework.

Giữ giới hạn của các case UI guard: nếu không có control phù hợp thì chỉ xác nhận UI ngăn thao tác, không tuyên bố đã kiểm chứng backend error path.

Không bổ sung case Admin hủy Shipping vì oracle SRS chưa rõ.

## Bước 2 – Thực thi

Kiểm tra ba service. Không restart backend nếu đang hoạt động. Nếu cần startup/reset, kiểm tra backup và quyền đã được cấp đối với dữ liệu hiện tại.

Kiểm tra syntax và discovery sau chỉnh sửa.

Chạy toàn bộ 14 cases trên ba browser:

npm.cmd run test:feature -- FR-10 chromium

npm.cmd run test:feature -- FR-10 firefox

npm.cmd run test:feature -- FR-10 webkit

Không dừng các lượt chạy còn lại chỉ vì một browser có test Fail nghiệp vụ.

Mỗi browser phải có HTML report riêng, hiển thị Run by: 23120274 và ISO timestamp thực tế.

Phân loại từng Fail:

- Lỗi SUT.
- Lỗi automation.
- Lỗi test data.
- Lỗi môi trường hoặc cleanup.
- Chưa xác định.

Nếu phát hiện lỗi automation, sửa và chạy lại các case bị ảnh hưởng. Nếu thay đổi ảnh hưởng đến toàn bộ matrix, chạy lại đủ ba browser.

Không thay Expected Result để ép Pass.

## Bước 3 – Bug report và screenshot evidence

Chỉ tạo bug report khi đã tái hiện lỗi thực tế.

Đặc biệt kiểm tra:

- FR10-008: User hủy đơn Shipping.
- FR10-011: Admin chuyển Canceled thành Delivered.

Không mặc định hai nghi vấn này là bug trước khi có kết quả.

Với mỗi bug:

- Tạo Markdown bug report trong docs/bugs/.
- Có Bug ID, severity đề xuất, Steps to Reproduce, Expected Result, Actual Result, browser và test case liên quan.
- Gom các biểu hiện cùng nguyên nhân gốc nếu phù hợp.
- Lưu dữ liệu API xác nhận trạng thái thực tế.

Yêu cầu screenshot:

- Before action: hiển thị rõ order ID, trạng thái ban đầu và nút thao tác.
- After action: hiển thị đúng order ID và trạng thái thực tế sau thao tác.
- After reload: chứng minh trạng thái thực tế còn tồn tại.
- Các ảnh của một kịch bản phải thuộc cùng order và cùng lượt tái hiện.
- Cuộn đến đúng row trước khi chụp.
- Nếu ảnh row riêng thiếu ngữ cảnh, bổ sung ảnh vùng giao diện phù hợp mà không làm lộ dữ liệu người dùng khác.
- Mở và kiểm tra trực tiếp tất cả screenshot được lựa chọn cho bug report trước khi bàn giao.

Nếu evidence từ lượt chạy chính thức chưa đủ, chỉ tái hiện bổ sung case liên quan trên Chromium. Không chạy lại toàn bộ matrix chỉ để bổ sung ảnh.

Không cộng lượt tái hiện bổ sung vào kết quả chính thức.

Không tự tạo GitHub Issues.

## Bước 4 – Kiểm tra cleanup

Xác nhận mỗi test case đã cleanup thành công theo ownership transaction.

Kiểm tra cuối:

- Không còn order synthetic FR-10.
- Không còn user synthetic FR-10.
- Các order/user và dữ liệu nghiệp vụ có sẵn được bảo toàn.
- Không có bản ghi phụ thuộc bị bỏ lại nếu source có các bảng liên quan.

Nếu cleanup thất bại, báo rõ đối tượng còn lại và nguyên nhân, không tự reset database hoặc xóa dữ liệu ngoài phạm vi.

## Bước 5 – Tổng hợp kết quả

Cập nhật docs/workflow/06-fr10.md và README.md:

- Nội dung review và các chỉnh sửa thực tế.
- Kết quả từng test case trên ba browser.
- Automated/executed/pass/fail/skip.
- Ba HTML reports chính thức.
- Danh sách bug đã xác minh.
- Kết quả cleanup.
- Những giới hạn kiểm thử.
- Các thiếu sót của AI và cách xử lý.

Mở ba HTML reports để xác nhận MSSV và ISO timestamp.

Kiểm tra report, screenshot và logs không chứa token, mật khẩu hoặc dữ liệu nhạy cảm.

Ghi tương tác hiện tại vào docs/audit/ai-audit.md đúng bốn trường và quy tắc ghi phản hồi cuối trước khi gửi.

## Giới hạn

- Chỉ thực hiện FR-10.
- Không sửa source EShop.
- Không sửa FR-04 hoặc FR-15.
- Không thay đổi test data nghiệp vụ hoặc Expected Result.
- Không tạo bằng chứng giả.
- Không tự xác nhận Human Review.
- Không tạo GitHub Issues.
- Không tự commit hoặc push.
- Không thêm dependency/framework không cần thiết.
- Chưa tổng hợp bài nộp cuối cùng.

Sau khi hoàn thành, tóm tắt kết quả chính thức, các bug, kết quả cleanup, đường dẫn reports và các file đã tạo/sửa.

Nếu có chỉnh sửa test scripts thực chất, đề xuất commit tương ứng.

Dừng tại PENDING_HUMAN_REVIEW cuối FR-10.
````````

**AI Output:**

````````markdown
Đã hoàn tất thực thi FR-10, dừng tại **PENDING_HUMAN_REVIEW**.

- **14 cases, 42 lượt chính thức: 36 Pass, 6 Fail, 0 Skip**. Mỗi browser: 12 Pass/2 Fail.
- **FR10-BUG-001:** User hủy được Shipping.
- **FR10-BUG-002:** Admin chuyển Canceled thành Delivered.
- Cả hai đã xác minh bằng UI/API/reload; severity **Major đề xuất**, chưa sửa và chưa tạo Issue. Sáu ảnh evidence đã được mở kiểm tra.
- Cleanup **42/42** thành công; không còn dữ liệu synthetic FR-10, toàn bộ dữ liệu baseline giữ nguyên. **28 lượt đầu** được giữ riêng, không cộng vào kết quả chính thức.

Ba reports đã kiểm tra MSSV và ISO timestamp:

- [Chromium](E:/KiemThu/HW04/reports/chromium/FR-10/2026-12-13T08-44-48-478Z-8b454e6c-e24d-41ed-b9d8-a59bdb3e3d82/index.html)
- [Firefox](E:/KiemThu/HW04/reports/firefox/FR-10/2026-12-13T08-46-15-432Z-44cb2d36-453c-49b4-b96a-cba45acd5649/index.html)
- [WebKit](E:/KiemThu/HW04/reports/webkit/FR-10/2026-12-13T08-49-03-638Z-b28e456d-a44d-498f-a217-6949bf6d9a15/index.html)

File đã cập nhật/tạo:

- `fixtures/fr10.resources.js`, `fixtures/fr10.fixture.js`, `tests/FR-10/order-checks.js`.
- `README.md`, [06-fr10.md](E:/KiemThu/HW04/docs/workflow/06-fr10.md), `docs/reviews/phase-06-fr10.md`, `docs/audit/ai-audit.md`.
- `docs/workflow/06-fr10-execution.json`, `06-fr10-review-corrections.diff`.
- `docs/bugs/FR10-BUG-001.md`, `FR10-BUG-002.md` và hai thư mục ảnh/observations tương ứng.
- HTML reports cùng assets; giữ nguyên các reports đầu.

Đề xuất commit: `test(fr10): verify SQLite binding and pre-reload order invariants`.

Giữ nguyên JSON, Expected Result, hai specs, FR-04/FR-15 và source SUT. Chưa commit/push. AI Audit đã lưu đúng phản hồi cuối này.
````````

---

## Interaction 17

**AI Tool Name:** Codex

**Date and Time:** 2026-12-13 16:17:01 (UTC+7)

**User Prompt:**

````````text
# Hoàn tất FR-10

Sử dụng $web-automation-testing và $ai-audit-logging.



Tôi xác nhận Human Review cuối FR-10:

- Chấp nhận 14 test cases, JSON test data và Expected Result.
- Chấp nhận các chỉnh sửa automation sau review.
- Chấp nhận kết quả chính thức 42 lượt thực thi: 36 Pass, 6 Fail, 0 Skip.
- Chấp nhận cơ chế SQLite cleanup có kiểm tra ownership và kết quả bảo toàn dữ liệu baseline.
- Chấp nhận FR10-BUG-001 và FR10-BUG-002 với severity Major.
- Chấp nhận sáu screenshot evidence.
- Chấp nhận giới hạn không kiểm thử admin hủy Shipping do SRS chưa rõ ràng và các case chỉ kiểm chứng UI guard.
- Chấp nhận ba HTML reports chính thức sau khi kiểm tra MSSV và ISO timestamp.

GitHub Issues đã tạo:

- FR10-BUG-001: [https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/5](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/5)
- FR10-BUG-002: [https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/6](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/6)

## Yêu cầu

1. Kiểm tra hai URL Issue đúng Bug ID, nội dung và evidence.
2. Cập nhật Human Review FR-10 thành ACCEPTED theo đúng quyết định tôi xác nhận.
3. Cập nhật README.md, docs/workflow/06-fr10.md, docs/reviews/phase-06-fr10.md và hai bug report với URL Issue, trạng thái bug và kết quả Human Review.
4. Ghi nhận các thiếu sót AI thực tế và cách chỉnh sửa automation để phục vụ AI Critique cuối bài.
5. Giữ nguyên 42 lượt thực thi chính thức. Không cộng 28 lượt chạy ban đầu vào kết quả chính thức.
6. Kiểm tra đầy đủ các deliverables FR-10, đường dẫn reports và screenshot evidence.
7. Cập nhật số liệu tổng thể HW04:

- FR-04: 14 cases, 42 lượt, 18 Pass, 24 Fail, 1 bug.
- FR-15: 17 cases, 51 lượt, 27 Pass, 24 Fail, 3 bugs.
- FR-10: 14 cases, 42 lượt, 36 Pass, 6 Fail, 2 bugs.
- Tổng: 45 automated test cases, 135 lượt thực thi, 81 Pass, 54 Fail, 0 Skip, 6 bugs, 6 GitHub Issues và 9 HTML reports chính thức.

8. Kiểm tra Git log để xác nhận số commit thực sự thay đổi test scripts. Không tính commit tài liệu, snapshot hoặc reports.
9. Ghi tương tác hiện tại vào docs/audit/ai-audit.md đúng bốn trường và lưu chính xác phản hồi cuối trước khi gửi theo Skill hiện có.

## Giới hạn

- Không chạy lại test hoặc chụp thêm screenshot.
- Không sửa automation scripts, JSON hoặc HTML reports.
- Không sửa source SUT.
- Không tạo GitHub Issue mới.
- Không đánh dấu bug đã được sửa.
- Không chỉnh sửa Agent Skills.
- Không tạo thêm tài liệu không cần thiết.
- Không tự commit hoặc push.
- Chưa tổng hợp báo cáo nộp bài hoặc xuất PDF.

Hoàn tất FR-10, trả lời ngắn gọn danh sách file đã cập nhật, số commit test scripts hợp lệ và những vấn đề còn thiếu nếu có.
````````

**AI Output:**

````````markdown
FR-10 đã **ACCEPTED** theo xác nhận của bạn. Đã kiểm tra [Issue #5](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/5) và [Issue #6](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/6): đúng nội dung/evidence, vẫn **Open – chưa sửa**.

Đã cập nhật 6 file:

- `README.md`
- `docs/workflow/06-fr10.md`
- `docs/reviews/phase-06-fr10.md`
- `docs/bugs/FR10-BUG-001.md`
- `docs/bugs/FR10-BUG-002.md`
- `docs/audit/ai-audit.md` — đã lưu đúng phản hồi cuối này.

Git log xác nhận **9 commit test scripts hợp lệ**: FR-04: 2, FR-15: 4, FR-10: 3.

Tổng HW04: **45 cases, 135 lượt, 81 Pass, 54 Fail, 0 Skip, 6 bugs, 6 Issues, 9 reports chính thức**.

Không thiếu deliverable FR-10 trong phạm vi yêu cầu. Lưu ý: hai Issue có nội dung HTML/Markdown bị lặp, evidence vẫn đầy đủ. Không chạy lại test, sửa artifacts kiểm thử hoặc commit/push.
````````

---
