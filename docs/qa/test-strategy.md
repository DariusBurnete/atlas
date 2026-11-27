# ATLAS – QA Test Strategy

## 1. Purpose

This document defines the overall quality assurance approach for ATLAS. It describes how quality will be evaluated throughout development and how test results and defects will be recorded.

## 2. Quality objectives

- Verify that implemented features satisfy their documented requirements and acceptance criteria.
- Detect defects as early as practical.
- Verify integration between the React frontend, backend services, map provider and other external services.
- Protect existing functionality through regression testing.
- Produce traceable evidence of test design, execution and outcomes.

## 3. Scope

Testing will cover the frontend, backend, integrations, data persistence and user-facing workflows as they are introduced.

The scope will expand incrementally with each development milestone. Features not yet implemented are not considered testable.

## 4. Test levels

- **Unit testing:** isolated functions and business logic, primarily with Vitest.
- **Component testing:** React components and user-facing behavior, using React Testing Library where appropriate.
- **Integration testing:** communication between components, services, storage and APIs.
- **System / end-to-end testing:** complete user workflows in a real browser, using Playwright.
- **Acceptance testing:** verification against feature acceptance criteria.

## 5. Test types

- Functional testing
- Exploratory testing
- Positive and negative testing
- Regression testing
- Compatibility testing
- Usability testing
- Accessibility testing
- Performance testing
- API testing, when backend endpoints are introduced
- Data integrity testing, when persistence is introduced

## 6. Test design techniques

Select techniques according to feature risks and behavior:

- Equivalence partitioning
- Boundary value analysis
- Decision table testing
- State transition testing
- Error guessing
- Checklist-based testing
- Exploratory testing

Not every technique is necessary for every feature. The selected techniques should be justified by the feature's requirements and risks.

## 7. Tools

- Vitest for unit tests
- React Testing Library for component tests
- Playwright for browser-based end-to-end tests
- Browser DevTools for console, network and performance investigation
- Postman or an equivalent API client when API testing is applicable
- Git and GitHub for version control and traceability

## 8. Test environment

Record the actual environment for each execution, including:
- Operating system and version
- Browser and version
- Viewport dimensions
- Application build or Git commit
- Relevant environment configuration

Do not claim compatibility with browsers or devices that have not been tested.

## 9. Test data

Use controlled, non-sensitive test data. Record relevant test data in test cases or fixtures. External map tiles and services are dependencies and may affect reproducibility.

## 10. Defect management

Each confirmed defect should have:
- Unique ID and concise title
- Environment
- Preconditions and reproduction steps
- Expected and actual results
- Severity and priority
- Evidence where useful
- Status and retest outcome

Do not create bug reports for behavior that has not been reproduced or sufficiently investigated.

## 11. Entry and exit principles

Testing may begin when the feature is available in a testable build and its expected behavior is understood.

A feature's test activity can be considered complete when planned tests have been executed or explicitly marked blocked/not applicable, results are recorded, significant defects are triaged, and remaining risks are documented.

A PASS result means the observed behavior met the stated expected result in the recorded environment; it does not prove the absence of all defects.

## 12. Reporting and evidence

Store plans, test cases, execution records, exploratory notes and defect reports under `docs/qa/`. Store automated test source files under the relevant frontend or backend `tests/` directory. Store selected screenshots, recordings and logs under `docs/qa/evidence/`, referenced from the corresponding execution or defect record.

## 13. Review

Update this strategy when the architecture, risk profile, technology stack or testing approach changes materially.
