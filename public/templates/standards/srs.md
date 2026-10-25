# Software Requirements Specification (SRS)

> **Institutional Capstone Standard:** Modeled after approved College of Computing Studies (CCS) capstone specifications and aligned with ISO/IEC/IEEE 29148. This template integrates the **Master Use Case Diagram** as the core engine driving Section 3.2, which cascades directly into the SDD, STD, and SPMP across Capstone 1 and Capstone 2.

> **Samples, not requirements:** The project name, actors, use cases, features, and version numbers below are examples to show the structure. Replace them with your own capstone details and follow your adviser's required format.

---

## Front Matter

### Institutional Header
```
                       [INSTITUTION / UNIVERSITY NAME]
                        COLLEGE OF COMPUTING STUDIES
                               [City, Province]

                     Software Requirements Specification
                                    (SRS)

                                [PROJECT TITLE]
     [e.g., AI-Powered Ordering and Logistics Management System with Spatial Pricing]

                                 IT Group [00]
                                [GROUP CODENAME]

                        [Lastname, Firstname] - Project Manager
                        [Lastname, Firstname] - System Developer
                        [Lastname, Firstname] - Quality Assurance

                                 [MONTH - YEAR]
```

---

### Approval & Signatures

The following signatures indicate formal review and approval of the enclosed Software Requirements Specification.

| Role | Name | Signature | Date |
| --- | --- | --- | --- |
| **Project Manager** | [Name] | ____________________ | [YYYY-MM-DD] |
| **System Developer** | [Name] | ____________________ | [YYYY-MM-DD] |
| **System Quality Assurance** | [Name] | ____________________ | [YYYY-MM-DD] |
| **Capstone Adviser** | [Name, Degree / Title] | ____________________ | [YYYY-MM-DD] |
| **Panel Chairperson** | [Name, Degree / Title] | ____________________ | [YYYY-MM-DD] |
| **Client / Partner Organization** | [Name, Designation] | ____________________ | [YYYY-MM-DD] |
| **Technical Panel Member** | [Name, Degree / Title] | ____________________ | [YYYY-MM-DD] |
| **Technical Panel Member** | [Name, Degree / Title] | ____________________ | [YYYY-MM-DD] |
| **Dean, College of Computing Studies** | [Name, DIT / PhD] | ____________________ | [YYYY-MM-DD] |

---

### Document Change History Log

> **One continuous version history:** Capstone 1 and Capstone 2 are the same SRS. Capstone 2 continues the document; it does not reset the version. If the latest approved version is `1.2`, the next change is `1.3`, then `1.4`. Do not jump to `2.0` just because the term changed. Every revision gets the next number.

#### Table 1: Change History Log
| Date Revised | Reason For Changes | Changes Suggested By | Version Number |
| --- | --- | --- | --- |
| [YYYY-MM-DD] | Added initial system requirements and problem scope | System Developer | 1.0 |
| [YYYY-MM-DD] | Adjusted Use Case Diagram actors and relationships | Project Manager | 1.1 |
| [YYYY-MM-DD] | Refined delivery zone calculations and spatial constraints | Capstone Adviser | 1.2 |
| [YYYY-MM-DD] | Updated definitions, acronyms, and fixed formatting | Quality Assurance | 1.3 |
| [YYYY-MM-DD] | Baselined Capstone 1 requirements following Proposal Defense | Panel Chairperson | 1.4 |
| [YYYY-MM-DD] | Capstone 2 continuation: added payment gateway API and SMS OTP | System Developer | 1.5 |
| [YYYY-MM-DD] | Clarified Super Admin vs Branch Manager RBAC permissions | Capstone Adviser | 1.6 |
| [YYYY-MM-DD] | Added automated fee reconciliation post-process step | Client Partner | 1.7 |
| [YYYY-MM-DD] | Post-Mock Defense revisions to Section 3.2 and Performance Benchmarks | Technical Panel | 1.8 |
| [YYYY-MM-DD] | Final approved version for Oral Defense | Panel Chairperson | 1.9 |

> The dates and version numbers above are sample values. Replace them with your actual change history and never reset the version between capstone terms.

---

### Preface

This document serves as the Software Requirements Specification (SRS) for the capstone project titled **[Project Title]**. It is submitted in partial fulfillment of the requirements for the degree of Bachelor of Science in Information Technology / Computer Science at the College of Computing Studies, [Institution Name].

The primary purpose of this specification is to define the functional, interface, performance, and quality requirements necessary to modernize [Client / Business Name]'s operations. It outlines the technical roadmap transitioning from [manual logbooks / legacy spreadsheet workflows] to a centralized, secure digital platform.

This specification serves as the authoritative agreement between the student development group, client stakeholders, academic advisers, and the defense panel.

---

## 1. Introduction

### 1.1 Purpose
State the precise goal of this document. Explain what operations the software modernizes, how informal or manual processes are replaced, and what automated capabilities (e.g., real-time notifications, geospatial calculations, AI assistants, RBAC dashboards) are introduced.

### 1.2 Scope
List bullet points outlining what the system will deliver:
- An authenticated user portal supporting [Role 1, Role 2, Role 3].
- Real-time computation of [critical business metric/sales/inventory] to eliminate human errors.
- Integration of [external services: Maps, SMS, Payments, AI models].
- [Specific algorithmic or business logic: e.g., spatial polygon zoning, packaging box packing, closed-loop wallet reconciliation].
- Explicit out-of-scope boundaries (e.g., offline POS hardware integration is reserved for future versions).

### 1.3 Definitions, Acronyms, and Abbreviations

#### Table 2: Business & Domain Definitions
| Term | Definition |
| --- | --- |
| [Core Entity/Client] | [Definition of client enterprise or primary domain concept] |
| [Local Term/Vehicle] | [Local logistics mode, region-specific concept, or industry term] |
| [Special Feature] | [Definition of proprietary feature, e.g., Virtual Wallet, Trust Score] |
| [Service Zone 1] | [Definition of core primary direct delivery area] |
| [Service Zone 2] | [Definition of buffer or distance-based delivery area] |

#### Table 3: Technical Acronyms
| Abbreviation | Definition |
| --- | --- |
| **RBAC** | Role-Based Access Control: Security framework restricting features by user role. |
| **RWD** | Responsive Web Design: Dynamic layout adaptation across mobile and desktop. |
| **API** | Application Programming Interface: Protocols connecting software components. |
| **SMS** | Short Message Service: Cellular notifications for transactional updates. |
| **HTTPS** | Hypertext Transfer Protocol Secure: Encrypted communication channel. |
| **SRS** | Software Requirements Specification: The authoritative project requirements document. |
| **SDD** | Software Design Description: Architectural and data blueprint. |
| **STD** | Software Test Documentation: Quality strategy, test cases, and execution evidence. |
| **SPMP** | Software Project Management Plan: Schedule, WBS, and risk control document. |

### 1.4 References (APA 7th Edition with DOIs)
Cite authoritative academic literature and industry publications that justify your technical methodology, framework choices, and domain problem:
- Author, A. A., & Author, B. B. (Year). Title of journal article. *Title of Periodical*, *xx*(x), pp–pp. https://doi.org/xxxx
- Author, C. C. (Year). *Title of book or technical standard*. Publisher. https://doi.org/xxxx

### 1.5 Overview
Summarize the structure of the remaining document and the operational context of the system.

---

## 2. Overall Description

### 2.1 Product Perspective
Describe where the system sits in the technical ecosystem. Reference **Figure 1: Product Perspective of the System**, showing:
- User roles accessing via Client Web Browser (Desktop / Mobile).
- Web Server & Backend Application Logic (e.g., Node.js, PHP, Python).
- Cloud Relational Database (e.g., PostgreSQL, MySQL).
- External Cloud APIs (e.g., SMS Gateway, Payment Gateway, Maps Engine, AI LLM Service).

### 2.2 Product Functions (The Master Use Case Diagram)
Include **Figure 2: Master Use Case Diagram**. This diagram is the functional pivot of your capstone:
- **System Boundary Box:** Labeled with the application name.
- **Actors:** Primary end-users, branch managers, administrators, and system actors (Database, external APIs).
- **Use Cases:** Major functional verbs.
- **Relationships:**
  - `<<include>>`: Mandatory sub-processes (e.g., `Add to Cart` includes `Validate Delivery Zone`).
  - `<<extend>>`: Conditional/optional paths (e.g., `Register` extended by `Biometric Face ID Enrollment`; `Manage Orders` extended by `Override Delivery Zone`).

> **Golden Rule:** Every ellipse inside Figure 2 must directly map to a numbered subsection in Section 3.2 below!

### 2.3 User Characteristics
Define the user personas, their technical proficiency, access channels, and permissions under Role-Based Access Control (RBAC):
1. **Company Owner / Super Admin:** Highest system authority, manages branch provisioning, reviews financial statements, approves delivery zone boundaries.
2. **Branch Manager / Admin:** Oversees branch fulfillment, updates stock/menu, confirms orders, reconciles actual shipping costs, records expenses.
3. **Customer / Reseller:** Registers account, configures orders, chats with AI assistant, selects delivery coordinates, completes checkout.

### 2.4 Constraints
Detail real-world limitations that restrict system design:
- **Hardware Constraint:** Admin dashboard requires desktop viewing; mobile camera required for physical QR scanning.
- **Connectivity:** Requires active internet connection; no offline SQLite synchronization in current release.
- **API Dependencies:** Chatbot availability subject to third-party LLM rate limits and token quotas.
- **Logistics Constraint:** Inter-city orders dispatch via provincial bus cargo terminals; customers must meet couriers at terminal points.
- **Financial / Wallet Constraint:** Digital wallet operates as closed-loop store credit; non-withdrawable to external bank accounts.

### 2.5 Assumptions and Dependencies
- **Assumptions:** Users possess basic smartphone/web browser literacy; stable 4G/fiber connectivity exists across operational branch locations.
- **Dependencies:** Relies on third-party cloud hosting uptime (99.9%), SMS gateway account credits, and payment gateway sandbox/production approvals.

---

## 3. Specific Requirements

### 3.1 External Interface Requirements

#### 3.1.1 User Interfaces
Describe the key screens and responsive interaction flows:
- **Authentication Gateway:** Login/Register forms with input validation and role-based redirect.
- **Administrative Dashboard:** Real-time KPI cards, sales graphs, and multi-branch status monitors.
- **Order Management Console:** Live queue with status transition buttons and filterable tables.
- **Interactive Map Module:** Coordinate pinning, polygon boundary drawing, and zone overlays.

#### 3.1.2 Hardware Interfaces
- **Smartphones:** iOS/Android devices with functional camera module for QR code scanning and biometric capture.
- **Workstations / Laptops:** Minimum 1080p display recommended for administrative dashboard management.
- **Label / Receipt Printer (Optional):** Generates printed package manifests and physical tracking QR stickers.

#### 3.1.3 Software Interfaces
- **Web Server:** [e.g., Node.js 20+ / Apache 2.4+ / Nginx]
- **Backend Runtime:** [e.g., Next.js App Router / PHP 8.x / FastAPI]
- **Database Engine:** [e.g., PostgreSQL 15+ / MySQL 8.x]
- **Third-Party APIs:**
  - SMS Gateway: [e.g., Semaphore API]
  - Payment Gateway: [e.g., PayMongo API]
  - Geospatial Engine: [e.g., Leaflet / OpenStreetMap / Google Maps API]
  - AI Assistant: [e.g., Google Gemini AI API]

#### 3.1.4 Communications Interfaces
- **HTTPS:** 256-bit TLS encryption across all client-server interactions.
- **TCP/IP:** Reliable transport layer protocol.
- **JSON:** Lightweight standard format for client-server and API communication.
- **SQL / ORM:** Prepared statements preventing SQL injection vulnerabilities.

---

### 3.2 Functional Requirements (Use Case Specifications)

> Every usecase from Figure 2 is specified below using the standard 4-part structure.

#### 3.2.1 Use Case: Register
- **Brief Description:** Enables prospective customers to self-register an account with address coordinate validation.
- **Pre-Process Description:** Customer navigates to the registration page.
- **Initial Step-By-Step Description:**
  1. Customer inputs full name, email, contact number, and password.
  2. System executes bot prevention check (e.g., reCAPTCHA).
  3. System sends OTP via SMS for phone number verification.
  4. Customer pins their delivery location on the interactive map.
  5. System evaluates pinned coordinates against GeoJSON branch polygons and assigns a default service zone.
  6. *(Optional Extension)* Customer captures live photo for Face ID verification.
- **Post-Process Description:** User record is created with role `Customer`, authenticated session is initialized, and user is directed to the storefront.

#### 3.2.2 Use Case: Login
- **Brief Description:** Centralized authentication portal validating credentials and routing users via RBAC.
- **Pre-Process Description:** User has an active, registered account.
- **Initial Step-By-Step Description:**
  1. User enters username/email and password.
  2. System compares credentials against salted password hashes in the database.
  3. System checks account standing (Active, Pending Approval, Suspended).
  4. System routes user according to assigned role:
     - Customer → Storefront / Catalog
     - Branch Manager → Branch Operations Dashboard
     - Company Owner → Global Administration Dashboard
- **Post-Process Description:** Authenticated session cookie/JWT is issued with role claims.

#### 3.2.3 Use Case: Update Service Area
- **Brief Description:** Allows branch managers to draw delivery polygons, configure freight rates, and submit boundary change requests for Super Admin review.
- **Pre-Process Description:** Branch Manager is authenticated and in the Service Area panel.
- **Initial Step-By-Step Description:**
  1. Manager opens the interactive map drawing interface.
  2. Manager reshapes polygon vertices for Zone 1 (Core) and Zone 2 (Buffer).
  3. Manager updates destination table rates for Outside Service Area bus terminals.
  4. System runs spatial query against customer address table and renders impact table showing affected accounts.
  5. Manager submits change request with justification notes.
- **Post-Process Description:** Change request is logged with status `Pending Review`; current live delivery polygons remain active until Super Admin approves.

#### 3.2.4 Use Case: Manage Products
- **Brief Description:** Allows managers to create, update, archive, and monitor inventory items and customer feedback.
- **Pre-Process Description:** Manager is authenticated and in the Product Catalog module.
- **Initial Step-By-Step Description:**
  1. Manager navigates to the product table.
  2. Manager inputs new product name, price, flavor, packaging capacity (items per box), and image.
  3. Manager toggles availability status (Available, Out of Stock, Archived).
  4. Manager inspects customer star ratings and reviews.
- **Post-Process Description:** Product database updates and storefront reflects modified menu items immediately.

#### 3.2.5 Use Case: Add to Cart & Checkout
- **Brief Description:** Enables customers to select products, calculate packaging box requirements, compute location-based delivery fees, and place orders.
- **Pre-Process Description:** Customer is logged in and browsing menu items.
- **Initial Step-By-Step Description:**
  1. Customer selects product items, quantities, and adds them to cart.
  2. System calculates required packaging boxes based on item volume and box capacities.
  3. System checks customer delivery coordinates against branch GeoJSON service polygons:
     - Zone 1: ₱0 free direct delivery.
     - Zone 2: Distance fee per km + per-box packaging fee.
     - Outside Zone: Fixed terminal cargo fee per box.
  4. Customer reviews itemized summary and selects payment method (COD, Online Gateway, Digital Wallet).
  5. Customer confirms order; system records transaction and sends SMS notification.
- **Post-Process Description:** Order record created in database with status `Confirmed`, kitchen production queue updated, and customer redirected to tracking screen.

#### 3.2.6 Use Case: Conversational AI Ordering (Chatbot)
- **Brief Description:** Provides natural language product recommendations and automated in-chat cart creation.
- **Pre-Process Description:** Customer clicks the chat assistant widget.
- **Initial Step-By-Step Description:**
  1. Customer types natural language inquiry (e.g., *"What is best for a party of 20 people?"*).
  2. System passes user query and active menu context to the Gemini AI API.
  3. AI parses intent, recommends product packages, and formats interactive product cards.
  4. Customer clicks embedded "Add to Cart" button directly inside chat interface.
- **Post-Process Description:** Cart state is updated without navigating away from the chat session.

#### 3.2.7 Use Case: Manage Orders & Dispatch
- **Brief Description:** Allows branch staff to confirm order batches, generate physical tracking QR codes, override misclassified zones, and dispatch couriers.
- **Pre-Process Description:** Orders exist in the incoming branch queue.
- **Initial Step-By-Step Description:**
  1. Manager filters incoming orders by zone and requested schedule.
  2. System generates printable delivery manifest and unique tracking QR codes.
  3. Manager confirms order for kitchen preparation.
  4. *(Extension)* If GPS pin was inaccurate, Manager executes "Override Delivery Zone", recalculating fee and notifying customer via SMS.
- **Post-Process Description:** Order progresses to kitchen queue; manifest and QR codes ready for printing.

#### 3.2.8 Use Case: Set Delivery Status & Fee Reconciliation
- **Brief Description:** Transitions order through the delivery lifecycle and reconciles estimated courier fees against actual expenses.
- **Pre-Process Description:** Order is in preparation or transit.
- **Initial Step-By-Step Description:**
  1. Staff updates status sequentially: `Confirmed` → `Processing` → `Ready` → `Out for Delivery`.
  2. Courier delivers package; customer or courier scans QR code via smartphone, triggering `Completed` status.
  3. Manager inputs actual freight expense receipt from bus cargo/courier.
  4. System compares estimated delivery fee collected against actual expense:
     - Overpayment: System automatically credits excess back to customer's Digital Wallet.
     - Shortfall: Recorded in branch expense ledger.
- **Post-Process Description:** Database marks order `Completed`, wallet balance updated, and final delivery confirmation SMS sent to customer.

#### 3.2.9 Use Case: Manage Sales Analytics
- **Brief Description:** Renders role-scoped visual financial metrics and CSV export functionality.
- **Pre-Process Description:** User is authenticated with Manager or Super Admin role.
- **Initial Step-By-Step Description:**
  1. User navigates to Sales Analytics module.
  2. System filters data scope:
     - Branch Manager sees own branch sales, volume, and top products.
     - Company Owner sees consolidated multi-branch revenue and net profit comparisons.
  3. User filters metrics by date range, delivery zone, or payment channel.
  4. User clicks "Export CSV" for audit reporting.
- **Post-Process Description:** Report generated and downloaded for accounting records.

#### 3.2.10 Use Case: Manage Expenses
- **Brief Description:** Records and tracks daily branch operational costs (ingredients, fuel, courier receipts).
- **Pre-Process Description:** Authenticated user accesses Expense module.
- **Initial Step-By-Step Description:**
  1. Manager enters expense category, description, amount, receipt image, and date.
  2. System validates input and commits expense record.
  3. Owner views consolidated expense totals deducted from gross sales.
- **Post-Process Description:** Net profit figures dynamically update across all financial dashboards.

#### 3.2.11 Use Case: Manage Branches & System Administration
- **Brief Description:** Super Admin exclusive portal to provision branches, assign managers, and approve delivery zone modifications.
- **Pre-Process Description:** Company Owner is authenticated with Super Admin role.
- **Initial Step-By-Step Description:**
  1. Super Admin opens Branch Management console.
  2. Super Admin provisions new branch location and registers Branch Manager credentials.
  3. Super Admin opens Delivery Zone Approval Queue.
  4. System displays side-by-side visual map showing existing vs proposed polygon boundaries and affected customer counts.
  5. Super Admin clicks "Approve" (instantly updating production zones) or "Decline" with feedback.
- **Post-Process Description:** Approved boundary updates synchronized across all customer ordering apps in real-time.

---

### 3.3 Performance Requirements
All performance benchmarks must be measurable and testable:
- **Chatbot Response Latency:** AI assistant shall return response within 2.0 to 4.0 seconds; displays typing indicator after 500ms.
- **Concurrent User Capacity:** System shall support a minimum of 40 concurrent active sessions without degradation in page load speeds (< 2.0s).
- **Database Synchronization:** Inter-branch data replication shall complete within 3.0 seconds of database commit.
- **QR Code Generation:** System shall generate downloadable/printable tracking QR codes within 2.0 seconds of order dispatch.
- **QR Code Scanning Validation:** Mobile camera scan shall validate code and commit status transition in under 3.0 seconds over standard 4G mobile network.

---

### 3.4 Design Constraints
- **Platform:** Web application accessible across modern browsers (Chrome, Edge, Safari, Firefox) without requiring native app store installation.
- **Mobile-First QR Scanning:** QR verification interface strictly optimized for mobile device cameras.
- **UI Responsiveness:** Complies with Responsive Web Design (RWD); Admin dashboard designed for minimum 1280px desktop displays; Storefront optimized for 375px+ mobile viewports.
- **Third-Party API Boundaries:** Fallback error handling required for external API downtime (SMS queueing, cash payment fallback if payment gateway drops).

---

### 3.5 Software System Attributes (ISO/IEC 25010 Quality Model)

| Quality Characteristic | Architectural Measure & Verification Method |
| --- | --- |
| **Functional Suitability** | Complete implementation of all 11+ Use Cases in Section 3.2. Verified via Acceptance Testing in [STD](/standards/std). |
| **Reliability** | Atomic database transactions wrap critical flows (e.g., wallet deduction, order creation, SMS dispatch). Unhandled exceptions logged to audit table. |
| **Usability** | Guided checkout steps, automated packaging calculation, and interactive map pins minimize user entry errors. Usability testing with 10 target users. |
| **Security** | Role-Based Access Control (RBAC) enforced on every API route. Passwords hashed using bcrypt/Argon2. HTTPS mandatory. |
| **Portability** | Cross-platform compatibility across Windows, macOS, Linux, Android, and iOS browsers with zero client-side installation. |
| **Efficiency** | Client-side asset bundling, cached static assets, and indexed database queries keep CPU and RAM utilization within server tier limits. |
| **Maintainability** | Modular MVC or modular component architecture with strict TypeScript types, shared utility services, and Git version control. |
| **Compatibility** | Interoperable with third-party REST APIs via standard JSON serialization and HTTP status codes. |

---

### 3.6 Other Requirements
- **Data Privacy:** Compliance with the Data Privacy Act (e.g., Philippine RA 10173). Customer phone numbers and addresses encrypted at rest.
- **Audit Logging:** System automatically logs user ID, IP address, timestamp, and action for all administrative overrides and financial edits.

---

## 4. Appendixes

### 4.1 Appendix A: Pre-Approval Sheet
Attach signed pre-approval document from Capstone Committee and Department Chairperson.

### 4.2 Appendix B: Client-Developer Memorandum of Agreement (MOA)
Attach executed and signed MOA detailing IP ownership, student developer responsibilities, and client data access agreements.
