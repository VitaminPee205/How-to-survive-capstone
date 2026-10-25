# SCC Use Case Specification

> Use this template for each use case in Section 3.2 of the SCC IT SRS. One use case per subsection. Keep the wording consistent with the use-case diagram and Section 2.2.

## Identification

| Field | Value |
| --- | --- |
| Use Case ID | UC-[###] |
| Use Case Name | [Name] |
| Related requirement(s) | [REQ-F-###] |
| Primary actor | [Role] |
| Supporting actors | [Roles / external systems] |
| Priority | Must / Should / Could |

## Description

[One paragraph: what the actor wants to accomplish and what the system does.]

## Preconditions

- [The actor is authenticated and has the required role.]
- [The record, slot, or data required by the flow exists.]
- [Any external service needed by the flow is available.]

## Trigger

[What starts the use case — a button press, a scheduled event, an API call.]

## Main flow

| Step | Actor action | System response |
| --- | --- | --- |
| 1 | [Actor does something] | [System validates and responds] |
| 2 | [Actor does something] | [System records the result] |
| 3 | [Actor confirms] | [System shows confirmation and next step] |

## Alternate flows

| ID | Condition | System response |
| --- | --- | --- |
| A1 | Invalid or missing input | [Show a clear validation message; keep entered data] |
| A2 | Unauthorized role | [Deny the action; log the attempt] |
| A3 | External service unavailable | [Queue, retry, or show a fallback message] |
| A4 | Duplicate submission | [Reject with a useful message; do not create a duplicate] |

## Postconditions

**On success:**

- [The record/status is written.]
- [The actor sees confirmation.]
- [A notification or audit entry is created.]

**On failure:**

- [No partial record is committed.]
- [The actor receives an actionable error.]
- [The failure is logged.]

## Business rules

- [Rule: duplicate prevention, approval limit, allowed status transition.]
- [Rule: who can perform the action.]
- [Rule: what data must be retained.]

## Data

| Data | Source | Validation | Storage |
| --- | --- | --- | --- |
| [Field] | [Actor / system] | [Rule] | [Table / service] |

## Non-functional notes

- **Performance:** [Target response time]
- **Security:** [Authorization checks]
- **Usability:** [Error message or accessibility requirement]
- **Audit:** [What is logged]

## Revision history

| Date | Version | Change | Author |
| --- | --- | --- | --- |
| [YYYY-MM-DD] | 1.0 | Initial use case | [Name] |
