# ATLAS – Phase 2 Test Plan

## Foreword

Phase 1 did not need a test plan as it only represents the foremost
basis for the upcoming features such as the ones contained within Phase
2.

## 1. Plan information

-   **Project:** ATLAS
-   **Phase:** Phase 2 -- Map and country foundations
-   **Features covered:** Map Foundation, Map Configuration, Country
    Data, Country Selection, Random Country Selection and Selection
    Persistence
-   **Status:** In progress
-   **Related strategy:** `docs/qa/test-strategy.md`

## 2. Objective

Verify that the map and country-related functionality introduced in
Phase 2 works as intended and provides a reliable foundation for later
attraction discovery and trip planning.

Testing will cover map initialization and interaction, map
configuration, country data, country selection, random initial country
selection and persistence of the selected country according to the
defined requirements.

## 3. Scope

### In scope

-   Map initialization and rendering
-   Map style loading and configuration
-   Default map center and zoom levels
-   Map pan/drag and zoom interactions
-   Map controls and container resizing
-   Map lifecycle and cleanup during React component unmount/remount
-   Loading and error feedback
-   Country data, including country names and geographic coordinates
-   Country selection and the corresponding map camera update
-   Random initial country selection
-   Persistence of the selected country after page refresh or
    navigation, according to the implemented requirements
-   Browser console and network errors relevant to map and country data
    loading
-   Regression testing of previously implemented Phase 2 functionality
    after changes

### Out of scope

-   Attraction and POI data integration and markers
-   Attraction category filters and marker customization
-   Attraction selection and visited states
-   2D/3D switching and advanced 3D map features
-   Route drawing and route animation
-   Trip saving and persistence
-   Transport, distance, time and cost estimates
-   Backend API behavior not introduced as part of Phase 2

## 4. Test approach

1.  Review the Phase 2 requirements, acceptance criteria and
    feature-specific test cases before execution.
2.  Perform manual functional checks for each implemented feature in the
    target browser.
3.  Perform exploratory testing around map interactions, country
    selection, repeated actions, page refreshes, navigation and relevant
    network conditions.
4.  Inspect browser console and network requests for map-style, tile and
    country-data loading failures.
5.  Verify that selecting a country updates the map correctly and that
    random selection and persistence behave according to the
    requirements.
6.  Add automated tests where they provide reliable value. Map rendering
    depends on WebGL and external tile services, so avoid treating a
    mocked component test as proof that the real map renders correctly.
7.  Retest defects after fixes and run relevant regression checks across
    the Phase 2 features.
8.  Record execution results, defects and relevant evidence in the
    corresponding QA documents.

## 5. Risks and dependencies

-   Map style and tile services require network access.
-   External provider availability, rate limits, missing resources or
    style changes can affect map rendering.
-   WebGL support and graphics drivers can affect map display and
    interaction.
-   A map container with zero or incorrect dimensions can appear blank.
-   React lifecycle behavior can expose duplicate map instances or
    incomplete cleanup.
-   Country data may contain incorrect, incomplete or inconsistent names
    and geographic coordinates.
-   Incorrect country coordinates or camera settings can cause the map
    to focus on the wrong location or display a country poorly.
-   Random country selection may not behave consistently if the
    selection logic or available country data is incorrect.
-   Persistence mechanisms may fail to retain the selected country after
    a refresh or navigation.
-   Browser automation may require a real browser with WebGL support for
    meaningful rendering checks.

## 6. Entry criteria

-   The frontend can be started successfully.
-   Required dependencies for the Phase 2 features are installed.
-   The MapLibre map is integrated into a visible container with
    non-zero dimensions.
-   The intended map style and configuration are available.
-   Country data required for the implemented functionality is
    available.
-   Phase 2 feature requirements and acceptance criteria are defined and
    reviewed.
-   Relevant feature-specific test cases are prepared.

## 7. Exit criteria

-   All applicable planned tests for the implemented Phase 2 features
    have an execution result.
-   Failed and blocked tests are documented.
-   Critical/high-severity defects are fixed or explicitly accepted with
    rationale.
-   Relevant fixes have been retested.
-   Regression testing has been performed for affected Phase 2
    functionality.
-   Remaining risks, external dependencies and untested areas are
    recorded.
-   The Phase 2 test summary reflects the actual execution results.

## 8. Deliverables

-   Test strategy: `docs/qa/test-strategy.md`
-   Feature-specific test cases: `docs/qa/test-cases/`
-   Feature-specific execution records: `docs/qa/test-execution/`
-   Defects: `docs/qa/bug-reports/`
-   Evidence: `docs/qa/evidence/`
-   Test summary: `docs/qa/test-summary.md`

Feature-specific test cases and execution records should be added or
updated as each Phase 2 feature is implemented and tested.

## 9. Risks after testing

Record any untested browsers, devices, network conditions, country-data
limitations, external service dependencies or known issues here before
closing Phase 2.
