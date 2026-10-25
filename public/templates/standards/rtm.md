# Requirements Traceability Matrix (RTM)

> One table that proves every requirement was designed, implemented, tested, and evidenced. Keep it in the repository and update it when a requirement or test changes.

## ID conventions

- `REQ-F-###` — functional requirement
- `REQ-N-###` — non-functional requirement
- `DES-###` — design element or decision
- `TC-###` — test case
- `RES-###` — test result / evidence entry
- `BUG-###` — defect

IDs are stable. If wording changes, keep the ID and record the revision in the document control log.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| Draft | Requirement exists but is not approved |
| Approved | Requirement is baselined |
| Designed | A design element is linked |
| Implemented | Code exists and is reviewable |
| Verified | Test evidence exists and passes |
| Deferred | Explicitly moved out of this release |
| Blocked | Cannot proceed; reason recorded |

## Matrix

| Requirement ID | Requirement summary | Priority | Design reference | Implementation reference | Test case(s) | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REQ-F-001 | [Summary] | Must | DES-001 | [File / module / PR] | TC-001 | Verified | [Link] |
| REQ-F-002 | [Summary] | Should | DES-002 | [File / module / PR] | TC-002 | Implemented | [Link] |
| REQ-N-001 | [Summary] | Must | DES-003 | [File / module / PR] | TC-010 | Designed | [Link] |

## Coverage summary

| Metric | Count |
| --- | --- |
| Total in-scope requirements | [Count] |
| Requirements with a design reference | [Count] |
| Requirements with at least one test case | [Count] |
| Requirements verified | [Count] |
| Requirements deferred | [Count] |
| Requirements without evidence | [Count] |

## Review checklist

- [ ] Every approved requirement has an ID and a priority.
- [ ] Every requirement maps to at least one design element.
- [ ] Every Must requirement maps to at least one test case.
- [ ] Every executed test has a result and evidence link.
- [ ] Every failed test has a defect ID or an accepted deferral.
- [ ] Every scope change updates the matrix and the change log.
- [ ] The coverage summary is current.

## Change log

| Date | Change | Requirement / test affected | Reason | Updated by |
| --- | --- | --- | --- | --- |
| [Date] | [Change] | [IDs] | [Reason] | [Name] |
