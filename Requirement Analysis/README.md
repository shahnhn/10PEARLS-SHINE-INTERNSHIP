# Online Book Store: Requirement Analysis

Requirement analysis documentation for an Online Book Store, covering functional and non-functional requirements, user stories, Gherkin acceptance criteria, and requirement traceability.

This work was prepared as part of a QA internship (Manual Testing). It translates business needs for an e-commerce book shopping platform into structured, testable documentation that a QA team can use to design test cases and plan testing.

**Author:** Nehan Shah

---

## Project Overview

The Online Book Store lets customers browse and search a book catalog, view book details, manage a shopping cart, check out, pay online, and manage their account and order history.

The goal of this document is to analyse what the system must do and how well it must do it, and to express that in a form that can be tested. It demonstrates the core requirement analysis practices used in manual testing:

- Understanding the business goal and key user workflows
- Writing clear, verifiable functional and non-functional requirements
- Capturing user needs as structured user stories
- Defining acceptance criteria in Gherkin (Given-When-Then)
- Linking every requirement to the stories, scenarios, or test methods that verify it

## Document Structure

| Section | Content |
|---|---|
| 1. Introduction | Purpose and scope, business objectives, actors, conventions, references |
| 2. User Expectations and Key Workflows | What customers expect, plus main and alternate flows for registration and login, browsing and search, cart management, and checkout |
| 3. Functional Requirements | What the system shall do, with priorities |
| 4. Non-Functional Requirements | Performance, scalability, security, usability, reliability, compatibility |
| 5. User Stories | Customer needs in "As a / I want / so that" format |
| 6. Acceptance Criteria | Gherkin scenarios grouped into features |
| 7. Requirement Traceability | Mapping from requirements to objectives, stories, and scenarios |
| Appendices | Validation rules and standard system messages |


## Requirements at a Glance

| Item | Count |
|---|---|
| Functional requirements (FR-01 to FR-17) | 17 |
| Non-functional requirements (NFR-01 to NFR-19) | 19 |
| User stories (US-01 to US-13) | 13 |
| Gherkin acceptance scenarios (SC-01 to SC-22) | 22 |

Functional areas covered: registration and login, catalog and search, book details, cart and cart calculation, checkout, payment, order confirmation, account management, order history, logout, password reset, input validation, and stock validation.

Non-functional areas covered: performance, scalability, security, usability, reliability and availability, browser compatibility, and responsive design.

## Conventions

**Requirement language.** Every requirement statement uses "shall". Importance is expressed only through the priority column.

**Priority (MoSCoW)**

| Priority | Meaning |
|---|---|
| Must | Required for release |
| Should | Important, but release is possible without it |
| Could | Desirable |

**Identifier scheme**

| Prefix | Meaning |
|---|---|
| BO | Business objective |
| FR | Functional requirement |
| NFR | Non-functional requirement |
| US | User story |
| SC | Acceptance scenario (Gherkin) |

## Security Focus

Security is treated as a first-class requirement area rather than an afterthought. The security requirements (NFR-04 to NFR-13) are aligned with OWASP Top 10 risk categories and OWASP ASVS, and each one lists the main risk it addresses.

| Area | Requirement focus |
|---|---|
| Credential protection | Salted password hashing with Argon2id or bcrypt |
| Access control | Server-side authorization; protection against insecure direct object references (IDOR) |
| Transport security | HTTPS with TLS 1.2 or higher |
| Payment data | Handled by a PCI DSS-compliant payment provider |
| Session management | HttpOnly, Secure, and SameSite cookie attributes |
| Brute-force protection | Blocking or throttling after repeated failed logins |
| Injection and XSS | Server-side validation, parameterized queries, output encoding |
| CSRF | Anti-CSRF protection on state-changing requests |
| Business-logic abuse | Server-side price and total calculation |
| Logging and error handling | Security event logging; no stack traces or server details in errors |

Functional requirements also carry security behavior, for example generic login failure messages (FR-02), server-side input validation (FR-16), and server-side invalidation of the session on logout (FR-14).

## Acceptance Criteria

Acceptance criteria are written in Gherkin (Given-When-Then) and grouped into features:

| Feature | Scenarios |
|---|---|
| 1. User Registration | SC-01 to SC-03 |
| 2. Authentication and Session Management | SC-04 to SC-07 |
| 3. Book Browsing and Search | SC-08 to SC-10 |
| 4. Book Details | SC-11 |
| 5. Shopping Cart | SC-12 to SC-15 |
| 6. Checkout and Payment | SC-16 to SC-19 |
| 7. Order Confirmation and History | SC-20 to SC-21 |
| 8. Account Management and Access Control | SC-22 |

Example:

```gherkin
Scenario: Update Book Quantity
  Given the cart contains one book priced 20.00 with quantity 1
  When the customer changes the quantity to 3
  Then the system updates the quantity to 3
  And the cart subtotal is recalculated as 60.00
```

Scenarios use concrete values and exact message texts so that pass or fail can be decided without interpretation. Message texts and validation limits are defined in the appendices.

## Traceability

Section 7 of the document links each requirement to what justifies and verifies it:

- **Functional requirements** are mapped to a business objective, the user stories that describe them, and the acceptance scenarios that verify them.
- **Non-functional requirements** are mapped to a verification method (for example performance test, security test, usability review) and, where applicable, to acceptance scenarios.

This makes it possible to check coverage in both directions: from a business need down to its tests, and from any test back to the requirement it protects.

## How to Use This Document

**QA engineers**

1. Read the requirements and note any ambiguity.
2. Derive test cases from the acceptance scenarios, applying equivalence partitioning and boundary value analysis to the validation rules in the appendices.
3. Use the traceability tables to confirm each requirement has coverage.
4. Plan non-functional testing (performance, security, compatibility) using the verification methods listed.

**Developers and product owners**

1. Review the requirements and priorities.
2. Answer the open questions so proposed values can be confirmed.

## Assumptions and Open Items

- Targets and limits marked "proposed" (for example page load time, availability, lockout threshold, quantity limit) are working values pending stakeholder approval.
- Message texts in the appendices are proposed and should be confirmed with the product owner and UX.
- Open questions for stakeholders are listed in the document, such as guest checkout, password policy, and stock reservation timing.

## Next Steps

- Confirm open questions with stakeholders and update the document
- Design test cases from the acceptance scenarios
- Prepare a test plan covering functional, security, performance, and compatibility testing
- Select stable, high-value scenarios as candidates for the regression and automation suite

## References

- ISO/IEC/IEEE 29148: Requirements engineering
- OWASP Top 10 and OWASP Application Security Verification Standard (ASVS)
- PCI DSS (Payment Card Industry Data Security Standard)
- Gherkin reference, Cucumber documentation

The current edition of each reference should be confirmed before use.
