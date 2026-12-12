# HW04 - AI Automation Testing

Student: **23120274**. System under test (SUT): EShop.

Phase 03 setup is complete: SUT dependencies and Playwright are installed locally, and all three browsers passed environment/login checks. No business test cases are implemented. Review status: **PENDING_HUMAN_REVIEW**. See [the actual setup report](docs/workflow/03-setup.md) for commands, URLs, backup details, and verification limits.

Start with [repository instructions](AGENTS.md), [environment analysis](docs/workflow/01-environment.md), and [SUT analysis](docs/workflow/02-sut-analysis.md). The local SUT is in `eshop-sut/` and is ignored by HW04 Git. The current Phase 03 authorization permits setup only; older bootstrap phase labels do not authorize business implementation.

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
| `docs/reviews/` | Actual human review records, currently pending |
| `docs/submission/` | Future reviewed submission deliverables |

Empty directories contain only `.gitkeep` markers; these are not tests, execution evidence, or reports. Required final HTML reports and supporting assets in `reports/` or `playwright-report/` can be tracked for the public GitHub submission. Inspect reports before adding them. Dependencies, credentials, authentication state, temporary execution files, and raw evidence remain ignored.

## AI Audit Report

Use exactly four columns: **AI Tool Name**, **Date and Time**, **User Prompt**, and **AI Output**. Preserve actual prompts and outputs; long content may link to complete transcript files. Clearly mark unavailable timestamps and incomplete captures within those cells. Do not add human review, file manifests, AI decisions, hashes, or other audit fields. Human review stays separate under `docs/reviews/`.

See [the converted Phase 01 audit](docs/audit/phase-01-bootstrap.md) and [the reviewed-corrections interaction](docs/audit/phase-01-audit-corrections.md). Existing raw captures are preserved.

## Skills and next gate

Use `$web-automation-testing` with [.agents/skills/web-automation-testing/SKILL.md](.agents/skills/web-automation-testing/SKILL.md) for an authorized automation task. Use `$ai-audit-logging` with [.agents/skills/ai-audit-logging/SKILL.md](.agents/skills/ai-audit-logging/SKILL.md) to record actual AI prompts and outputs in the four-column format.

Root `package.json` and lockfile pin Playwright Test `1.66.0`. Observed Node.js is `v24.11.1`, npm `11.6.2` via `npm.cmd`. Use `npm.cmd ci` at root and in `eshop-sut/backend`, `eshop-sut/frontend-web`, and `eshop-sut/frontend-admin` when reproducing installation; skip mobile. Run `.\node_modules\.bin\playwright.cmd install chromium firefox webkit` at root. Back up SQLite before starting backend: its startup resets the database.

`npm.cmd run check:environment` checks services and demo logins on Chromium, Firefox, and WebKit; it is an infrastructure helper, excluded from business case/commit counts. Future authorized business runs use `npm.cmd run test:feature -- FR-04 chromium` (substitute FR-10/FR-15 and firefox/webkit). The helper refuses absent cases and creates no report for them. Each actual feature/browser run gets a unique report directory and a visible student ID plus real ISO timestamp. The temporary setup HTML report stays under ignored `tmp/setup/`.

Phase 03 results await human review. No business test design or next-phase work is authorized. Do not proceed automatically.
