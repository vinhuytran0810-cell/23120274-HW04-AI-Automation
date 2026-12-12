# Repository instructions

## Context and scope

HW04 is an individual AI Automation Testing assignment for student 23120274. The system under test (SUT) is EShop, with the user-provided upstream URL https://github.com/ttbhanh/eshop-sut. The planned stack is JavaScript, Node.js, Playwright Test, external JSON data, and Playwright HTML Reporter.

Current authorization: **Phase 01 bootstrap only**. Stop at its review gate. Do not select features, invent HW02 cases, install dependencies, clone the SUT, implement tests or execution helpers, run browser tests, generate execution reports, create GitHub Issues, commit, push, or enter Phase 02 under this authorization.

## Assignment constraints

- Preserve the same three HW02 features, one each from Pools A, B, and C; obtain their actual identities and cases from the human.
- Implement at least 12 meaningful automated cases per feature using external JSON or CSV (comma-separated values) data.
- Use at least three distinct meaningful assertion patterns.
- Execute every feature on Chromium, Firefox, and WebKit; retain at least nine feature-browser HTML (HyperText Markup Language) reports.
- Every report must visibly show `Run by: 23120274` and a real ISO 8601 execution timestamp captured from that run.
- Document genuine SUT defects with actual screenshots and GitHub Issues when the relevant phase and external action are authorized.
- Plan at least eight meaningful commits modifying actual test scripts. Bootstrap/documentation commits do not count. Never create empty files, cosmetic splits, or invented history to meet the count.
- Deliver an AI Audit Report, actual Human Review, gap analysis, a 200-300-word AI Critique, and an unlisted Vietnamese-narrated demonstration video.
- Never fabricate executions, timestamps, defects, screenshots, human decisions, or audit records.

These requirements come from the user's Phase 01 request. The PDF is present but its contents have not yet been verified. Compare it with these constraints when readable; surface discrepancies for human resolution rather than silently overriding either source.

## Skills

- Read `.agents/skills/web-automation-testing/SKILL.md` when preparing, reviewing, implementing, or executing web automation in an authorized phase. Its reusable workflow does not grant permission to advance phases.
- Read `.agents/skills/ai-audit-logging/SKILL.md` when recording actual AI prompts and outputs. Keep human review separate under `docs/reviews/`.
- Read only supporting references needed for the current task. Invoke explicitly with `$web-automation-testing` or `$ai-audit-logging` and include the repository skill path if discovery is unavailable.

## Phase gates

1. Bootstrap: repository structure, skills, conventions, audit, and plan. **Current phase; review pending.**
2. Requirements and SUT analysis: only after explicit human authorization; reconcile PDF and HW02, obtain the original three features, inspect source and interfaces, build traceability and gap analysis. No test implementation unless separately authorized.
3. Design and implementation: after approval of scenarios, expected results, data, and design; implement real tests and record incremental changes.
4. Static review and human review: record AI findings separately; obtain actual human decisions before calling reviewed work accepted.
5. Execution and triage: after authorization and prerequisites; execute the browser matrix, classify failures, and retain real evidence.
6. Submission: after review; assemble audit, human review, gap analysis, critique, reports, defects, and video.

End each phase with artifacts, unresolved items, and a review record. Do not advance automatically. Approval applies to the named scope and artifact revision only.

## Documentation and traceability

Use plain Markdown, explain abbreviations at first use, use repository-relative links and stable requirement/case IDs. Distinguish `PROPOSED`, `VERIFIED`, `BLOCKED`, `UNRESOLVED`, and `PENDING_HUMAN_REVIEW`. Record actual timestamps with timezone; an observation time is not a test execution time. Preserve input files and cite source page/section or source path and revision when available.

Maintain links from requirement and HW02 case through scenario, data row, script, run/browser, evidence, defect, and human decision. Mark missing links explicitly; do not invent identifiers for unavailable original cases. Store workflow records in `docs/workflow/`, audit records in `docs/audit/`, human decisions in `docs/reviews/`, and final deliverables in `docs/submission/`.

Use only `docs/audit/ai-audit.md`, beginning with `I use AI tools for the following tasks.` and one shared note that times were recorded during interactions (UTC+7). Append a sequential `## Interaction NN` for each new interaction, with exactly four fields: `AI Tool Name`, `Date and Time`, `User Prompt`, `AI Output`. Use no audit tables or separate phase reports. Format verifiable observation times as `YYYY-MM-DD HH:mm:ss (UTC+7)`, without milliseconds or repeated provenance explanations; never invent timestamps. If unavailable, use `[Chưa ghi nhận thời gian.]`. Preserve complete original prompts and actual final responses verbatim, using sufficiently long fenced blocks when necessary, and retain necessary artifact links. If no final response is available, AI Output contains only `[Chưa ghi nhận phản hồi cuối.]`. Do not add opening commentary, tool logs, capture/export explanations, repeated transcript/metadata warnings, redundant capture links or duplicate content. Remove extra blank lines only outside original prompts/final responses. Supplement missing timestamps or final responses directly in the corresponding existing Interaction; do not create a new Interaction solely for that purpose. Keep all existing interactions, actual prompt/final-response content, captures, snapshots and evidence. Human Review and AI Critique remain separate documents. Do not add manifests, decisions, hashes or other fields to the audit schema.

Before ending every completed repository task, finalize the exact user-facing completion response, save that same text in its Interaction's AI Output, then send it unchanged as the final response. Do not leave the current completed task with an output placeholder or require the user to remind you. If a final response changes before sending, update that same AI Output to match. Missing-output placeholders are only for genuinely unavailable historical output or interrupted/incomplete tasks.

## Git conventions

Use focused messages such as `docs(bootstrap): establish repository conventions` or, later, `test(<approved-feature>): cover <specific behavior>`. Review diffs, avoid secrets/generated noise, and retain original case intent. Commit or push only when explicitly authorized. The later eight-commit plan must describe genuine test-script changes; do not count bootstrap work or manufacture changes.

## Evidence and human review

Record commands, exit outcomes, environment limitations, source revisions, and actual files. Preserve failed runs and superseded review decisions. Never weaken assertions to force passing results, silently substitute actual behavior for expected results, or label AI self-review as human review. Use `PENDING_HUMAN_REVIEW` until a real human supplies feedback; record their identity as provided, actual feedback, artifact revision, decision, and time provenance without guessing.

Keep credentials, authentication state, personal data, and secrets out of tracked evidence. Retain sanitized derivatives with disclosure; do not silently alter evidence. Required final HTML reports, including their supporting assets, may be tracked in `reports/` or `playwright-report/` for the public GitHub submission. Inspect their contents before adding them. Dependencies, credentials, authentication state, and temporary execution files remain excluded; raw evidence is ignored by default.

## Unavailable information

Record missing inputs, uncertainty, and affected work. Continue independent authorized tasks. Stop dependent work when requirements, original test intent, expected results, environment access, or authorization are missing. Ask for the specific input at the relevant gate. Do not infer business rules from UI behavior alone or claim access to unavailable historical conversations.
