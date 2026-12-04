# Test Cases – Country Selection

## Feature

Country Selection – country data display and selection with country to country transition.

## Preconditions shared by the test cases

- The frontend application is available.
- The Country Selection feature is integrated into a visible page.
- Country data exists and is accessible.
- Network access is available unless the test specifically checks a network failure.

## TC-COUNTRY-001 – Verify country selection

**Priority:** High
**Technique:** Positive / State Transition testing

**Steps**
1. Open the ATLAS application.
2. Click the "Select country" button.
3. Select any of the listed countries in the dropdown.

**Expected result**
- A dropdown with available countries for selection appears.
- The view flies to the selected country's coordinates.

## TC-COUNTRY-002 – Verify repeated country selection

**Priority:** High
**Technique:** Positive / State Transition testing

**Steps**
1. Open the ATLAS application.
2. Click the "Select country" button.
3. Select countries from the dropdown list repeatedly.

**Expected result**
- The view flies to the selected country's coordinates each time.

## TC-COUNTRY-003 – Verify country selection from anywhere

**Priority:** High  
**Technique:** Exploratory testing

**Steps**
1. Open the ATLAS application.
2. Pan, rotate or pitch, zoom in or out the map.
3. Select any of the listed countries in the dropdown.

**Expected result**
- The view flies to the selected country, modifying the zoom to the country's default.

## TC-COUNTRY-004 – Verify same country selection, after move

**Priority:** Medium  
**Technique:** Exploratory testing

**Steps**
1. Open the ATLAS application.
2. Click the "Select country" button.
3. Select a country from the dropdown list.
4. Pan, zoom in or out and select the same country.

**Expected result**
- The view flies to the same country, and back to the country's default zoom.

## TC-COUNTRY-005 – Verify default selection restore

**Priority:** Low 
**Technique:** Positive / Integration testing

**Steps**
1. Open the ATLAS application.
2. Click the "Select country" button.
3. Select a country from the dropdown list.
4. Refresh or close and reopen the page.

**Expected result**
- The map restores the the initial default coordinates and the "Select country" button back to its default text

---

## Execution record template

For each execution, record:

- **Test case ID:**
- **Execution date/time:**
- **Tester:**
- **Build / Git commit:**
- **Browser and version:**
- **OS:**
- **Viewport:**
- **Actual result:**
- **Status:** PASS / FAIL / BLOCKED / NOT RUN
- **Evidence path:**
- **Defect ID (if applicable):**
- **Notes:**

Do not mark a test PASS until it has actually been executed and its expected result observed.
