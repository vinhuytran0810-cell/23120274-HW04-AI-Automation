# HW04 - AI Automation Testing

Student: **23120274**. System under test (SUT): EShop.

Repository: [23120274-HW04-AI-Automation](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation).

FR-04 now has **14 automated cases executed on all three browsers: 42 executions, 18 passed, 24 failed**. Each browser has 6 passed/8 failed; failures map to the reproduced phone-validation defect. FR-04 Human Review: **ACCEPTED**, based only on the user confirmation recorded in [the review record](docs/reviews/phase-04-fr04.md). See [the FR-04 results and official reports](docs/workflow/04-fr04.md), [FR04-BUG-001, Major, reported as Issue #1](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/1), and [the setup report](docs/workflow/03-setup.md).

FR-15 Human Review: **ACCEPTED**, đúng bảy quyết định của người dùng. **17 cases, 51 official executions: 27 Pass, 24 Fail, 0 Skip**; 9 Pass/8 Fail mỗi browser. Ba bug severity **Major** đã được báo cáo: [FR15-BUG-001 / #2](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/2), [FR15-BUG-002 / #3](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/3), [FR15-BUG-003 / #4](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/4). Cả ba **OPEN – NOT FIXED**; ảnh bổ sung và ba reports đã được human chấp nhận. Xem [kết quả/reports](docs/workflow/05-fr15.md#9-kết-quả-thực-thi-và-review-cuối) và [Human Review](docs/reviews/phase-05-fr15.md). Các lượt đầu/tái hiện evidence giữ riêng, không cộng vào51.

Start with [repository instructions](AGENTS.md), [environment analysis](docs/workflow/01-environment.md), and [SUT analysis](docs/workflow/02-sut-analysis.md). The local SUT is in `eshop-sut/` and is ignored by HW04 Git. FR-04 and FR-15 final Human Reviews are accepted. FR-10 has completed its authorized execution phase and is PENDING_HUMAN_REVIEW; see the current results below.

FR-10: **14 automated cases, 42 official executions: 36 Pass, 6 Fail, 0 Skip**, 12 Pass/2 Fail mỗi browser; **PENDING_HUMAN_REVIEW**. Hai bug [FR10-BUG-001](docs/bugs/FR10-BUG-001.md), [FR10-BUG-002](docs/bugs/FR10-BUG-002.md) đã tái hiện, Major đề xuất, chưa tạo Issue/chưa sửa. Xem [matrix, ba reports và cleanup](docs/workflow/06-fr10.md#10-review-corrections-và-kết-quả-thực-thi) và [Human Review pending](docs/reviews/phase-06-fr10.md). Hai lượt initial28 executions được giữ riêng; không cộng vào42 official. FR-10 chưa được cộng vào bảng accepted features dưới đây.

## Overall progress (accepted features only)

| Feature | Cases | Official executions | Pass | Fail | Bugs | Official HTML reports |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FR-04 | 14 | 42 | 18 | 24 | 1 | 3 |
| FR-15 | 17 | 51 | 27 | 24 | 3 | 3 |
| **Total** | **31** | **93** | **45** | **48** | **4** | **6** |

**8 commit test scripts thực chất đã tồn tại trước tác vụ này**: `fdba8d3`, `12684b3`, `c1ff1d0`, `74a90c9`, `49dd040`, `cc110aa`, `0a2cebc`, `ed9059a`. Hai commit cuối là FR-10 admin/shared và user cancellation. Không tạo commit/push trong tác vụ review/execution này. Kết quả FR-04/FR-15 ở bảng accepted giữ nguyên.

## Repository layout

| Path | Purpose |
| --- | --- |
| `.agents/skills/` | Reusable automation and AI audit skills, references, templates |
| `tests/` | Future real Playwright test scripts |
| `test-data/` | Future external JSON test datasets |
| `pages/`, `fixtures/` | Future page interactions and test fixtures |
| `scripts/` | Future execution/report helpers |
| `reports/{chromium,firefox,webkit}/` | Future feature/run-specific HTML output |
| `evidence/` | Future genuine screenshots, traces, and run manifests |
| `docs/input/` | Original assignment and HW02 inputs |
| `docs/workflow/` | Bootstrap, future traceability, plans, and gap analysis |
| `docs/audit/` | AI interaction records and available captures |
| `docs/reviews/` | Human review records; FR-04 accepted by the user |
| `docs/submission/` | Future reviewed submission deliverables |

Empty directories contain only `.gitkeep` markers; these are not tests, execution evidence, or reports. Required final HTML reports and supporting assets in `reports/` or `playwright-report/` can be tracked for the public GitHub submission. Inspect reports before adding them. Dependencies, credentials, authentication state, temporary execution files, and raw evidence remain ignored.

## AI Audit Report

Use only [docs/audit/ai-audit.md](docs/audit/ai-audit.md), starting with `I use AI tools for the following tasks.` Append one sequential `Interaction NN` after each interaction with exactly four fields: **AI Tool Name**, **Date and Time**, **User Prompt**, **AI Output**. Use no table or separate phase reports. Preserve actual content, preferably inline; never replace it with a summary, erase recorded factual content, or invent missing timestamps/output. Mark gaps for supplementation from chat history. Human Review and AI Critique remain separate.

The canonical audit preserves prior interactions and appends each new task using the concise four-field format in the audit skill. Prioritize the original prompt, actual final response and necessary artifact links, using real verifiable observation times. Supplement missing timestamps or output directly in the same Interaction; do not create another Interaction just for a supplement. Existing captures and evidence remain unchanged.

## Skills and next gate

Use `$web-automation-testing` with [.agents/skills/web-automation-testing/SKILL.md](.agents/skills/web-automation-testing/SKILL.md) for an authorized automation task. Use `$ai-audit-logging` with [.agents/skills/ai-audit-logging/SKILL.md](.agents/skills/ai-audit-logging/SKILL.md) to append actual prompts and outputs as four-field interactions in the canonical audit.

Root `package.json` and lockfile pin Playwright Test `1.66.0`. Observed Node.js is `v24.11.1`, npm `11.6.2` via `npm.cmd`. Use `npm.cmd ci` at root and in `eshop-sut/backend`, `eshop-sut/frontend-web`, and `eshop-sut/frontend-admin` when reproducing installation; skip mobile. Run `.\node_modules\.bin\playwright.cmd install chromium firefox webkit` at root. Back up SQLite before starting backend: its startup resets the database.

`npm.cmd run check:environment` checks services and demo logins on Chromium, Firefox, and WebKit; it is an infrastructure helper, excluded from business case/commit counts. Future authorized business runs use `npm.cmd run test:feature -- FR-04 chromium` (substitute FR-10/FR-15 and firefox/webkit). The helper refuses absent cases and creates no report for them. Each actual feature/browser run gets a unique report directory and a visible student ID plus real ISO timestamp. The temporary setup HTML report stays under ignored `tmp/setup/`.

FR-04 Human Review is **ACCEPTED** for exactly the six user-confirmed decisions: 14 cases/scripts, 42 executions (18 Pass/24 Fail), Major severity, four evidence screenshots, automation corrections, and acknowledgement that FR04-013/014 have not verified post-success invariants. [Issue #1](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/1) is **REPRODUCED, REPORTED, OPEN – NOT FIXED**. Reports/results/scripts remain unchanged. No tests were rerun, new issue created, commit or push performed in this finalization task. FR-15 is also accepted as recorded above. FR-10 execution results are recorded separately and remain PENDING_HUMAN_REVIEW.
