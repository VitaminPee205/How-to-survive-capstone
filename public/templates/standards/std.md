# Software Test Documentation (STD)

> Educational structure aligned with common ISO/IEC/IEEE 29119-3 practice. It is not an official ISO template. Replace headings and formatting with your school's required template.

## Document control

| Field | Value |
| --- | --- |
| Project | [Project name] |
| Document ID | STD-[Project]-[Version] |
| Version | [0.1] |
| Status | Draft / In review / Approved |
| Author | [Name] |
| Reviewers | [Names] |
| Approver | [Name] |
| Last updated | [YYYY-MM-DD] |

## 1. Test scope and objectives

- **In scope:** [Core flows, roles, integrations, non-functional risks]
- **Out of scope:** [What is not tested and why]
- **Quality risks:** [The failures that would hurt users or the defense most]
- **References:** [Approved SRS, approved SDD, build/commit]

## 2. Test strategy and levels

| Level | Scope | Owner | Evidence |
| --- | --- | --- | --- |
| Unit | [Functions / components] | Developer | Test output |
| Integration | [Interfaces / database] | Developer / QA | Test log |
| System | [End-to-end flows] | QA | Screenshot / recording |
| Acceptance | [Requirement acceptance criteria] | QA / Stakeholder | Signed result |
| Regression | [Previously working flows] | QA | Test log |
| Non-functional | [Performance, security, usability] | QA | Metrics / review |

## 3. Entry and exit criteria

### Entry criteria

- [ ] Approved SRS and SDD
- [ ] Test environment and data available
- [ ] Test cases reviewed
- [ ] Smoke test passes

### Exit criteria

- [ ] All Must requirements have executed cases
- [ ] No open critical defects
- [ ] High-severity defects have an accepted workaround or deferral
- [ ] Test summary and coverage report exist
- [ ] Known gaps and residual risks are signed off

## 4. Environment, tools, and data

| Item | Value |
| --- | --- |
| Build / commit | [Hash] |
| Staging URL | [URL] |
| Browser / device | [Versions] |
| Database | [Version / seed] |
| Test accounts | [Roles] |
| Test data | [Source, synthetic / anonymized] |
| Tools | [Framework, API client, accessibility tool] |

## 5. Test cases

| ID | Requirement | Preconditions | Steps | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-001 | REQ-F-001 | [State] | [Steps] | [Expected] | [Actual] | Pass / Fail / Blocked | [Link] |
| TC-002 | REQ-F-002 | [State] | [Steps] | [Expected] | [Actual] | Pass / Fail / Blocked | [Link] |
| TC-003 | REQ-N-002 | [State] | [Steps] | [Expected] | [Actual] | Pass / Fail / Blocked | [Link] |

## 6. Execution results

| Date | Tester | Build | Cases run | Passed | Failed | Blocked | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Date] | [Name] | [Hash] | [Count] | [Count] | [Count] | [Count] | [Notes] |

## 7. Defect log and severity

| ID | Description | Severity | Requirement | Owner | Status | Retest result |
| --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | [Description] | Critical / High / Medium / Low | REQ-F-001 | [Name] | Open / Fixed / Deferred | [Result] |

Severity guidance:

- **Critical:** core flow unavailable or data loss.
- **High:** major flow blocked with no workaround.
- **Medium:** workaround exists; user impact is limited.
- **Low:** cosmetic or minor inconvenience.

## 8. Coverage and traceability

| Requirement | Test case(s) | Status | Evidence |
| --- | --- | --- | --- |
| REQ-F-001 | TC-001 | Covered | [Link] |
| REQ-N-002 | TC-003 | Partial | [Link] |

Summary: [X of Y in-scope requirements covered; list the gaps and why.]

## 9. Test summary and sign-off

- **Overall result:** [Pass / Pass with known issues / Fail]
- **Coverage:** [Percentage or counts]
- **Residual risks:** [What remains unverified]
- **Deferred defects:** [IDs and reason]
- **Tester:** [Name, date]
- **Reviewer:** [Name, date]
- **Approver:** [Name, date]
