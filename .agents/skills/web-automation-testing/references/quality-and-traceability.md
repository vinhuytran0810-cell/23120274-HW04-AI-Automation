# Quality and traceability reference

## Mapping and gap review

For each real original case, record the following fields. Use `UNRESOLVED` or `NOT_RUN` for unavailable values, rather than invented links.

| Requirement source/ID | Original case ID | Scenario ID | Preconditions and rule source | Data file/row ID | Script/title | Expected result and assertion | Browser/run ID | Evidence/report | Defect | Human decision/revision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

This is a schema, not a completed test case. Retain a separate disposition for cases omitted, split, merged, blocked, or awaiting approved corrections.

Before implementation, check original case coverage and intent, boundaries/negative paths, dependencies, measurable expected outcomes, data privacy/reset, and known contradictions. Before review, check meaningful distinct assertions, selector evidence, independence, no hidden skips, and all required feature/browser combinations. A count is not evidence of coverage: explain each gap and its impact.

## Failure classification

| Category | Evidence needed | Next action |
| --- | --- | --- |
| SUT defect | Reproducible difference from a sourced expected result with valid setup/data | Preserve steps, expected/actual results, screenshot, environment and source revision; propose issue when authorized |
| Automation defect | Locator, synchronization, setup, or assertion logic demonstrably wrong | Fix the automation, retain prior result, record rerun |
| Test-data problem | Invalid, conflicting, stale, or missing data violates case preconditions | Correct data without changing intent; retain provenance and rerun |
| Environmental problem | Service/browser/network/configuration prerequisite fails | Record diagnosis, restore prerequisite when authorized, rerun |
| Unresolved failure | Evidence cannot distinguish causes | Keep unresolved, list hypotheses and next discriminating check |

Do not classify a mismatch as a SUT defect solely because a test failed. Do not change the expected result solely because the implementation differs.

## Actual run/defect record fields

A run manifest should record actual run ID, start/end ISO 8601 times with timezone, command, environment/base URL, SUT/test revisions (or explicit uncommitted snapshot reference), data version, runner/browser versions, feature/case IDs, outcomes, exit code, report/evidence paths, and previous run ID on reruns. Capture identity metadata at runtime and verify it in rendered reports.

A defect record should contain sourced expected result, actual result, reproducible steps, affected case and run, screenshot/trace links, environment/revision, classification confidence, and actual issue URL only after creation. Do not invent issue IDs, screenshots, timestamps, or pass counts.
