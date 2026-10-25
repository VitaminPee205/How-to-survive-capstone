# Software Requirements Specification (SRS) — SCC IT Edition

> Educational template based on the BSIT SRS structure used by the Saint Columban College College of Computing Studies. It is not an official SCC form. Confirm the current required format with your adviser and panel. Project details and version numbers in this template are samples; replace them with your own.

## Document header and footer

Put this line in the header of every page:

> [Project Title] · Software Requirements Specification · Document Version No. [1.2] · Published Date: [Month Year]

Put `Page X of Y` in the footer. Update the page numbers after the final layout.

## Cover page

```text
SAINT COLUMBAN COLLEGE
COLLEGE OF COMPUTING STUDIES
Pagadian City

Software Requirements Specification
(SRS)

[Project Title]

[Group Name]

[Member Name] — Project Manager
[Member Name] — System Developer
[Member Name] — System Quality Assurance

[Month Year]
```

## Signature page

The following signatures indicate approval of the enclosed Software Requirements Specification.

| Name | Role | Signature | Date |
| --- | --- | --- | --- |
| [Name] | Project Manager | | |
| [Name] | System Developer | | |
| [Name] | System Quality Assurance | | |
| [Name] | Adviser | | |

Presented to and approved by the Panel Members:

| Name | Role | Signature | Date |
| --- | --- | --- | --- |
| [Name] | Chairperson | | |
| [Name] | Client | | |
| [Name] | Technical Panel Member | | |
| [Name] | Technical Panel Member | | |

Submitted to and accepted by:

| Name | Role | Signature | Date |
| --- | --- | --- | --- |
| [Name] | Dean, College of Computing Studies | | |

## Change history

| Date Revised | Reason for Changes | Changes Suggested By | Version Number |
| --- | --- | --- | --- |
| [YYYY-MM-DD] | Initial contents | [Name] | 1.0 |
| [YYYY-MM-DD] | [Change] | [Name] | 1.1 |
| [YYYY-MM-DD] | Capstone 2 continuation: [change] | [Name] | 1.2 |

Every revision gets a new row and a new version. Do not silently edit an approved version. Do not reset the version between Capstone 1 and Capstone 2; continue with the next number.

## Preface

This document serves as the Software Requirements Specification (SRS) for the capstone project titled **[Project Title]**. It is submitted in partial fulfillment of the requirements for the degree of **Bachelor of Science in Information Technology** at the **College of Computing Studies, Saint Columban College, Pagadian City**.

The purpose of this specification is to define the functional and non-functional requirements of the system, describe its users and external interfaces, and provide the authoritative requirements baseline for design, implementation, testing, and defense.

## Table of contents

Generate this automatically in your word processor after the final layout. Include every numbered heading and update the page numbers.

## List of figures

| Figure | Title | Page |
| --- | --- | --- |
| Figure 1 | Product Perspective | [Page] |
| Figure 2 | Use Case Diagram | [Page] |

## List of tables

| Table | Title | Page |
| --- | --- | --- |
| Table 1 | Change History Log | [Page] |
| Table 2 | Definitions | [Page] |

## 1. Introduction

### 1.1 Purpose

[What this SRS is for, who will use it, and why it is the authoritative requirements document for the project.]

### 1.2 Scope

[The product, the problem, the primary users, and the explicit boundaries of this version. State what is out of scope.]

### 1.3 Definitions, Acronyms, and Abbreviations

| Term / Acronym | Definition |
| --- | --- |
| [Term] | [Definition] |
| [Acronym] | [Expanded form] |
| [Role] | [What this role can do] |

### 1.4 References

Use the citation style required by SCC. Cite the sources you actually used for the problem, domain, and technical approach.

1. [Source]
2. [Source]

### 1.5 Overview

[One short paragraph mapping the rest of the document: Section 2 Overall Description, Section 3 Specific Requirements, Section 4 Appendices.]

## 2. Overall Description

### 2.1 Product Perspective

[Where the system sits in the current workflow, what it replaces, and a context diagram of users and external systems.]

**Figure 1: Product Perspective** — [Insert or reference the diagram.]

### 2.2 Product Functions

[Summarize the major functions and the use-case map. Keep this high-level; details belong in Section 3.2.]

- [Function 1]
- [Function 2]
- [Function 3]

**Figure 2: Use Case** — [Insert or reference the diagram.]

### 2.3 User Characteristics

| User class | Description | Primary needs | Access level |
| --- | --- | --- | --- |
| [User class] | [Who they are] | [What they need] | [Role] |
| [Administrator] | [Who they are] | [What they need] | [Role] |

### 2.4 Constraints

- **Technical:** [Stack, hosting, device, integration limits]
- **Academic:** [Handbook, rubric, calendar, defense format]
- **Data:** [Privacy, retention, access]
- **Operational:** [Schedule, team capacity, client availability]

### 2.5 Assumptions and Dependencies

- [Assumption]
- [Dependency on an external service, approval, or data source]

## 3. Specific Requirements

### 3.1 External Interface Requirements

#### 3.1.1 User Interfaces

[Major screens, navigation, roles, accessibility, and the core user flows. Reference wireframes or prototypes.]

#### 3.1.2 Hardware Interfaces

[Devices, sensors, printers, scanners, or network equipment the system depends on.]

#### 3.1.3 Software Interfaces

| System / service | Interface | Direction | Data exchanged | Owner |
| --- | --- | --- | --- | --- |
| [System] | [API / database / library] | In / Out | [Data] | [Team / provider] |

#### 3.1.4 Communications Interfaces

[Protocols, formats, email/SMS gateways, network requirements, and failure behavior.]

### 3.2 Functional Requirements (Use Cases)

Write one subsection per use case. Use the **SCC Use Case Specification** template for each one.

#### 3.2.1 Use Case: [Name]

- **Actor(s):** [Primary and supporting actors]
- **Description:** [What the actor wants and what the system does]
- **Preconditions:** [What must be true before the flow starts]
- **Main flow:** [Numbered steps, one action per step]
- **Alternate flows:** [Validation, permission, missing data, timeout]
- **Postconditions:** [What is true after success and after failure]
- **Business rules:** [Duplicate checks, approval limits, status rules]

#### 3.2.2 Use Case: [Name]

[Repeat the same structure.]

### 3.3 Performance Requirements

| ID | Requirement | Target / measure | Verification |
| --- | --- | --- | --- |
| PERF-001 | [Response time] | [Target] | [Test / measurement] |
| PERF-002 | [Concurrent users] | [Target] | [Load test] |

### 3.4 Design Constraints

- [Required stack, hosting, compatibility, or standards]
- [Data retention, privacy, or academic policy]
- [Devices, browsers, or network assumptions]

### 3.5 Software System Attributes

| Attribute | Requirement | Acceptance measure |
| --- | --- | --- |
| Reliability | [Requirement] | [Measure] |
| Availability | [Requirement] | [Measure] |
| Security | [Requirement] | [Measure] |
| Maintainability | [Requirement] | [Measure] |
| Portability | [Requirement] | [Measure] |
| Usability | [Requirement] | [Measure] |

### 3.6 Other Requirements

[Reports, backups, audit trails, notifications, legal or client requirements that do not fit elsewhere.]

## 4. Appendices

### 4.1 Use-case diagram and supporting figures

[Insert the diagram and reference the use cases it contains.]

### 4.2 Data dictionary and ERD

[Define entities, fields, relationships, and constraints used by the requirements.]

### 4.3 Prototypes and screenshots

[Reference the user-interface requirements and the current design direction.]

### 4.4 Supporting documents

[Approved proposal, client letters, survey instruments, or other evidence.]
