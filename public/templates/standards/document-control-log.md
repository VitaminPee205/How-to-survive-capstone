# Document Control Log

> Use this to prove that your document set has an owner, a version, a reviewer, and an approval trail. Keep one log for the whole capstone, not one per document.

## 1. Document register

| Document ID | Title | Version | Status | Owner | Location | Last updated |
| --- | --- | --- | --- | --- | --- | --- |
| SRS-001 | Software Requirements Specification | 0.1 | Draft | [Name] | [Link] | [YYYY-MM-DD] |
| SDD-001 | Software Design Description | 0.1 | Draft | [Name] | [Link] | [YYYY-MM-DD] |
| STD-001 | Software Test Documentation | 0.1 | Draft | [Name] | [Link] | [YYYY-MM-DD] |
| SPMP-001 | Software Project Management Plan | 0.1 | Draft | [Name] | [Link] | [YYYY-MM-DD] |
| RTM-001 | Requirements Traceability Matrix | 0.1 | Draft | [Name] | [Link] | [YYYY-MM-DD] |

Status values: Draft, In review, Approved, Baselined, Superseded.

## 2. Version history

| Document | Version | Date | Author | Change summary | Reviewed by | Approved by |
| --- | --- | --- | --- | --- | --- | --- |
| [SRS-001] | 0.1 | [Date] | [Name] | Initial draft | [Name] | [Name] |
| [SRS-001] | 0.2 | [Date] | [Name] | [Change] | [Name] | [Name] |

## 3. Approval records

| Document | Version | Approver | Role | Decision | Date | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| [SRS-001] | 1.0 | [Name] | Adviser | Approved | [Date] | [Comments] |

## 4. Change requests

| CR ID | Date | Requested by | Document / scope affected | Reason | Impact | Decision | Approved by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CR-001 | [Date] | [Name] | [Document] | [Reason] | [Scope / schedule / risk] | Approved / Rejected / Deferred | [Name] |

## 5. Distribution and access

| Audience | Documents | Access level | Owner |
| --- | --- | --- | --- |
| Team | All working drafts | Edit | [PM] |
| Adviser | Review copies | Comment | [PM] |
| Panel | Submitted set | Read-only | [PM] |

## 6. Review gate record

| Gate | Date | Attendees | Entry criteria met | Exit criteria met | Open actions | Chair |
| --- | --- | --- | --- | --- | --- | --- |
| Requirements review | [Date] | [Names] | Yes / No | Yes / No | [Actions] | [Name] |
| Design review | [Date] | [Names] | Yes / No | Yes / No | [Actions] | [Name] |
| Test readiness review | [Date] | [Names] | Yes / No | Yes / No | [Actions] | [Name] |
| Documentation review | [Date] | [Names] | Yes / No | Yes / No | [Actions] | [Name] |

## 7. Housekeeping rules

- One source of truth per document; link to it instead of emailing copies.
- Do not edit an approved document silently; create a new version.
- Record who approved each baseline and when.
- Keep the RTM and the document register in sync.
- Archive superseded versions rather than deleting them.
