# Test Plan and Evidence Log

- **Project:** [Project name]
- **Version / commit:** [Version or commit hash]
- **Environment:** [Staging URL / build]
- **Tester:** [Name]
- **Date:** [YYYY-MM-DD]

## Scope

**In scope**

- [Core flow 1]
- [Core flow 2]
- [Permission or role check]

**Out of scope**

- [What was not tested and why]

## Test cases

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| TC-01 | [Happy path] | [Steps] | [Expected] | [Actual] | Pass / Fail | [Screenshot or log link] |
| TC-02 | [Validation] | [Steps] | [Expected] | [Actual] | Pass / Fail | [Link] |
| TC-03 | [Permission] | [Steps] | [Expected] | [Actual] | Pass / Fail | [Link] |
| TC-04 | [Duplicate submission] | [Steps] | [Expected] | [Actual] | Pass / Fail | [Link] |
| TC-05 | [Empty state] | [Steps] | [Expected] | [Actual] | Pass / Fail | [Link] |

## Edge cases

- [Two users act at the same time]
- [Invalid or missing input]
- [Session expiry]
- [External service unavailable]
- [Large record set]

## Regression checks

- [ ] Authentication and role access
- [ ] Core create / read / update / delete flow
- [ ] Demo seed data loads
- [ ] Backup recording matches the current build
- [ ] No secrets in the client bundle or repository

## Defects found

| ID | Description | Severity | Owner | Status |
| --- | --- | --- | --- | --- |
| BUG-01 | [Description] | Low / Medium / High | [Name] | Open / Fixed / Deferred |

## Sign-off

- **Tester:** [Name, date]
- **Reviewer:** [Name, date]
- **Known limitations accepted:** [List]
