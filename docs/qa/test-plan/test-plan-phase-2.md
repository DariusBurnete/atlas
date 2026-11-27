# ATLAS – Phase 2 Test Plan

## Foreword

Phase 1 did not need a test plan as it only represents the foremost basis for the upcoming features such as the ones contained within Phase 2.

## 1. Plan information

- **Project:** ATLAS
- **Phase:** Phase 2 – Map and country foundations
- **Feature covered by this initial plan:** Map Foundation
- **Status:** Draft; update after implementation and execution
- **Related strategy:** `docs/qa/test-strategy.md`

## 2. Objective

Verify that the initial MapLibre map is displayed and supports the basic interactions required as a foundation for later country selection and attraction discovery.

## 3. Scope

### In scope

- Map initialization and rendering
- Dark map style loading
- Pan/drag interaction
- Zoom in and zoom out
- Map container resizing
- Map lifecycle and cleanup during React component unmount/remount
- Loading and error feedback
- Browser console and network errors relevant to map loading

### Out of scope

- Country selector and random country selection
- Attraction markers and category filters
- 2D/3D switching
- Route drawing and route animation
- Trip saving and persistence
- Backend API behavior

## 4. Test approach

1. Review acceptance criteria and test cases before execution.
2. Perform manual functional checks in the target browser.
3. Perform exploratory testing around resizing, repeated interactions, slow/failed network and navigation away from the map.
4. Inspect browser console and network requests for map-style/tile failures.
5. Add automated tests where they provide reliable value. Map rendering depends on WebGL and external tile services, so avoid treating a mocked component test as proof that the real map renders correctly.
6. Retest defects after fixes and run relevant regression checks.

## 5. Test environment

Record actual values during execution:

- OS: ____________________
- Browser/version: ____________________
- Viewport: ____________________
- Git commit/build: ____________________
- Network: ____________________
- Date/time and tester: ____________________

## 6. Risks and dependencies

- Map style and tile services require network access.
- External provider availability, rate limits or style changes can affect results.
- WebGL support and graphics drivers can affect rendering.
- A map container with zero or incorrect dimensions can appear blank.
- React lifecycle behavior can expose duplicate map instances or incomplete cleanup.
- Browser automation may require a real browser with WebGL support for meaningful rendering checks.

## 7. Entry criteria

- The frontend can be started successfully.
- MapLibre dependency is installed.
- MapView is integrated into a visible container with a non-zero height.
- The intended map style URL is configured.
- Acceptance criteria and test cases are reviewed.

## 8. Exit criteria

- All applicable planned tests have an execution result.
- Failed and blocked tests are documented.
- Critical/high-severity defects are fixed or explicitly accepted with rationale.
- Relevant fixes have been retested.
- Remaining risks and external dependencies are recorded.

## 9. Deliverables

- Test cases: `docs/qa/test-cases/map-foundation.md`
- Execution record: `docs/qa/test-execution/map-foundation-execution-001.md`
- Defects: `docs/qa/bug-reports/`
- Evidence: `docs/qa/evidence/map-foundation/`
- Summary: `docs/qa/test-summary.md`

## 10. Risks after testing

Record any untested browsers, devices, network conditions or known limitations here before closing the feature.
