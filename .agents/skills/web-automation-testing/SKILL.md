---
name: web-automation-testing
description: Map existing web test cases and verified requirements into data-driven Playwright tests, review them, and produce traceable browser evidence within an authorized testing phase.
---

# Web automation testing

## Entry and inputs

Read repository instructions and establish the authorized phase before acting. Required inputs for dependent work are authoritative requirements, original selected cases and feature scope, actual system under test (SUT) source/revision, relevant interface access, environment/setup instructions, test data constraints, required browsers, report identity rules, and review decisions. Record missing inputs; continue only independent authorized work.

Do not treat this skill as authorization to install, clone, execute, publish issues, commit, or advance phases. Obtain project-specific counts and business rules from inputs; this skill does not define them.

## Workflow and gates

1. Inspect requirements and existing cases. Preserve IDs, provenance, feature selection, and intent; list contradictions and missing expected results.
2. Inspect actual SUT source and relevant web interfaces within scope. Record source revision, routes, validation paths, services, and observable states. Distinguish specified rules, implementation behavior, and unresolved assumptions.
3. Derive sourced business rules, dependencies, preconditions, setup/cleanup needs, and observable expected results. Stop affected cases if the oracle (the basis for deciding correctness) is unclear.
4. Map original cases to automation scenarios. Record splits, merges, omissions, and proposed corrections explicitly for human decision; never silently change intent. Use [references/quality-and-traceability.md](references/quality-and-traceability.md) for mapping and gap review.
5. Prepare external JSON or CSV (comma-separated values) datasets with stable row IDs, expected outcomes, boundaries, invalid inputs, isolation/reset needs, and no secrets. Separate case data from environment configuration.
6. Design selectors using accessible roles/names, labels, or stable test IDs verified in the interface. Centralize reusable page interactions and fixtures where useful; avoid brittle position/CSS selectors unless documented.
7. In the authorized implementation phase, generate data-driven Playwright Test scripts with independent case IDs, explicit preconditions, safe setup/cleanup, and linked data rows. Do not manufacture cases to meet a count.
8. Choose distinct assertions appropriate to the requirements: for example visible state/text, navigation/URL, and exact counts or business-state values. Assert the meaningful outcome and negative side effects when applicable, using Playwright's retrying assertions.
9. Perform static AI review of traceability, count/coverage gaps, selectors, data, assertions, isolation, and browser assumptions. Record findings and limitations; static review is not execution.
10. Submit concrete artifacts and open decisions for actual human review. Keep `PENDING_HUMAN_REVIEW` until feedback exists. Record requested changes, resolve them, and obtain acceptance of the relevant revision before marking reviewed work accepted.
11. Only in an authorized execution phase, run the required browser-feature matrix against a ready environment. Capture real start/end timestamps, command, versions, source revision, dataset revision, browser, exit outcome, and report/evidence paths.
12. Classify each failure as SUT defect, automation defect, test-data problem, environmental problem, or unresolved failure using [references/quality-and-traceability.md](references/quality-and-traceability.md). Preserve failures and rerun lineage.
13. Generate reports and screenshots from actual runs. Verify visible identity and timestamp requirements in each real report. Never backdate metadata or create evidence for an unexecuted scenario. File external defects only when authorized and supported by reproducible evidence.
14. Maintain traceability through requirements, original cases, scenarios, data, scripts, runs, evidence, defects, and review decisions. Deliver actual coverage, omissions, failures, unresolved items, and artifact links.

## Outputs and stopping conditions

Produce only phase-authorized artifacts: sourced scenario/traceability mapping and gaps; external datasets; reusable interactions and test scripts; AI static-review findings and genuine human decisions; actual run manifests, reports, evidence, and defect references.

Stop dependent work at an authorization/review gate, missing original intent, conflicting rules, ambiguous expected results, inaccessible SUT, unsafe/non-resettable data, unavailable browser environment, or insufficient failure evidence. Record the blocker and exact input needed. Never invent business rules, weaken assertions to force passing, silently replace expectations with actual behavior, fabricate execution evidence, or present AI review as human review. Avoid arbitrary fixed waits; use observable readiness conditions. Any exceptional fixed wait requires a documented cause, bounded duration, and why state-based synchronization is unavailable.
