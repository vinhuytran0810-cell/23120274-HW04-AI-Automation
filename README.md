# HW04 - AI Automation Testing

Student: **23120274**. System under test (SUT): EShop.

Repository: [23120274-HW04-AI-Automation](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation).

FR-04 now has **14 automated cases executed on all three browsers: 42 executions, 18 passed, 24 failed**. Each browser has 6 passed/8 failed; failures map to the reproduced phone-validation defect. FR-04 Human Review: **ACCEPTED**, based only on the user confirmation recorded in [the review record](docs/reviews/phase-04-fr04.md). See [the FR-04 results and official reports](docs/workflow/04-fr04.md), [FR04-BUG-001, Major, reported as Issue #1](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/1), and [the setup report](docs/workflow/03-setup.md).

FR-15 Human Review: **ACCEPTED**, đúng bảy quyết định của người dùng. **17 cases, 51 official executions: 27 Pass, 24 Fail, 0 Skip**; 9 Pass/8 Fail mỗi browser. Ba bug severity **Major** đã được báo cáo: [FR15-BUG-001 / #2](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/2), [FR15-BUG-002 / #3](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/3), [FR15-BUG-003 / #4](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/4). Cả ba **OPEN – NOT FIXED**; ảnh bổ sung và ba reports đã được human chấp nhận. Xem [kết quả/reports](docs/workflow/05-fr15.md#9-kết-quả-thực-thi-và-review-cuối) và [Human Review](docs/reviews/phase-05-fr15.md). Các lượt đầu/tái hiện evidence giữ riêng, không cộng vào51.

Start with [repository instructions](AGENTS.md), [environment analysis](docs/workflow/01-environment.md), and [SUT analysis](docs/workflow/02-sut-analysis.md). The local SUT is in `eshop-sut/` and is ignored by HW04 Git. FR-04 and FR-15 final Human Reviews are accepted. FR-10 final Human Review is ACCEPTED; all three features are complete within their approved scopes.

FR-10 Human Review: **ACCEPTED** theo đúng tám quyết định của người dùng. **14 cases, 42 official executions: 36 Pass, 6 Fail, 0 Skip**, 12 Pass/2 Fail mỗi browser. [FR10-BUG-001 / Issue #5](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/5) và [FR10-BUG-002 / Issue #6](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/6): **Major, REPRODUCED, REPORTED, OPEN – NOT FIXED**. Người dùng chấp nhận corrections, SQLite cleanup/baseline, sáu ảnh, giới hạn SRS/UI guard và ba reports có MSSV/ISO timestamp. Xem [matrix/reports](docs/workflow/06-fr10.md#10-review-corrections-và-kết-quả-thực-thi), [hoàn tất FR-10](docs/workflow/06-fr10.md#11-human-review-cuối-và-hoàn-tất-fr-10), [Human Review](docs/reviews/phase-06-fr10.md). Giữ28 lượt initial riêng, không cộng vào42 official.

## Overall progress (Human Review accepted)

| Feature | Cases | Official executions | Pass | Fail | Skip | Bugs | GitHub Issues | Official HTML reports |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| FR-04 | 14 | 42 | 18 | 24 | 0 | 1 | 1 | 3 |
| FR-15 | 17 | 51 | 27 | 24 | 0 | 3 | 3 | 3 |
| FR-10 | 14 | 42 | 36 | 6 | 0 | 2 | 2 | 3 |
| **Total** | **45** | **135** | **81** | **54** | **0** | **6** | **6** | **9** |

**9 commit test scripts hợp lệ** đã kiểm tra Git log/diff: `fdba8d3`, `12684b3`, `c1ff1d0`, `74a90c9`, `49dd040`, `cc110aa`, `0a2cebc`, `ed9059a`, `fc5a965` (FR-04:2, FR-15:4, FR-10:3). Không tính commit tài liệu/snapshot/reports/bootstrap; không tạo commit/push trong tác vụ hoàn tất. [Chi tiết từng commit](docs/workflow/06-fr10.md#git-log9-commit-test-scripts-thực-chất). Các lượt initial/tái hiện bổ sung của từng feature giữ riêng, không cộng vào135 chính thức.

## Repository layout

| Path | Purpose |
| --- | --- |
| `.agents/skills/` | Reusable automation and AI audit skills, references, templates |
| `tests/` | JavaScript Playwright tests for FR-04, FR-15 and FR-10 |
| `test-data/` | External JSON test data linked to case IDs |
| `pages/`, `fixtures/` | Page interactions, isolated setup and cleanup fixtures |
| `scripts/` | Existing execution/report helpers |
| `reports/{chromium,firefox,webkit}/` | Nine official reports plus preserved earlier runs |
| `evidence/` | Future genuine screenshots, traces, and run manifests |
| `docs/input/` | Original assignment and HW02 inputs |
| `docs/workflow/` | Bootstrap, future traceability, plans, and gap analysis |
| `docs/audit/` | AI interaction records and available captures |
| `docs/reviews/` | Human Review records; FR-04, FR-15 and FR-10 accepted |
| `docs/submission/` | Future reviewed submission deliverables |

Empty directories contain only `.gitkeep` markers; these are not tests, execution evidence, or reports. Required final HTML reports and supporting assets in `reports/` or `playwright-report/` can be tracked for the public GitHub submission. Inspect reports before adding them. Dependencies, credentials, authentication state, temporary execution files, and raw evidence remain ignored.

## AI Audit Report

Use only [docs/audit/ai-audit.md](docs/audit/ai-audit.md), starting with `I use AI tools for the following tasks.` Append one sequential `Interaction NN` after each interaction with exactly four fields: **AI Tool Name**, **Date and Time**, **User Prompt**, **AI Output**. Use no table or separate phase reports. Preserve actual content, preferably inline; never replace it with a summary, erase recorded factual content, or invent missing timestamps/output. Mark gaps for supplementation from chat history. Human Review and AI Critique remain separate.

The canonical audit preserves prior interactions and appends each new task using the concise four-field format in the audit skill. Prioritize the original prompt, actual final response and necessary artifact links, using real verifiable observation times. Supplement missing timestamps or output directly in the same Interaction; do not create another Interaction just for a supplement. Existing captures and evidence remain unchanged.

## Skills and next gate

Use `$web-automation-testing` with [.agents/skills/web-automation-testing/SKILL.md](.agents/skills/web-automation-testing/SKILL.md) for an authorized automation task. Use `$ai-audit-logging` with [.agents/skills/ai-audit-logging/SKILL.md](.agents/skills/ai-audit-logging/SKILL.md) to append actual prompts and outputs as four-field interactions in the canonical audit.

Root `package.json` and lockfile pin Playwright Test `1.66.0`. Observed Node.js is `v24.11.1`, npm `11.6.2` via `npm.cmd`. Use `npm.cmd ci` at root and in `eshop-sut/backend`, `eshop-sut/frontend-web`, and `eshop-sut/frontend-admin` when reproducing installation; skip mobile. Run `.\node_modules\.bin\playwright.cmd install chromium firefox webkit` at root. Back up SQLite before starting backend: its startup resets the database.

`npm.cmd run check:environment` checks services and demo logins on Chromium, Firefox, and WebKit; it is an infrastructure helper, excluded from business case/commit counts. Future authorized business runs use `npm.cmd run test:feature -- FR-04 chromium` (substitute FR-10/FR-15 and firefox/webkit). The helper refuses absent cases and creates no report for them. Each actual feature/browser run gets a unique report directory and a visible student ID plus real ISO timestamp. The temporary setup HTML report stays under ignored `tmp/setup/`.

FR-04 Human Review is **ACCEPTED** for exactly the six user-confirmed decisions: 14 cases/scripts, 42 executions (18 Pass/24 Fail), Major severity, four evidence screenshots, automation corrections, and acknowledgement that FR04-013/014 have not verified post-success invariants. [Issue #1](https://github.com/vinhuytran0810-cell/23120274-HW04-AI-Automation/issues/1) is **REPRODUCED, REPORTED, OPEN – NOT FIXED**. Reports/results/scripts remain unchanged. No tests were rerun, new issue created, commit or push performed in this finalization task. FR-15 is also accepted as recorded above. FR-10 final Human Review is also ACCEPTED; Issues #5/#6 remain Open, not fixed. No submission report or PDF has been assembled under this finalization.
