# Test Cases – Map Foundation

## Feature

Map Foundation – initial MapLibre map rendering and basic interactions.

## Preconditions shared by the test cases

- The frontend application is available.
- The Map Foundation feature is integrated into a visible page.
- The browser supports WebGL.
- Network access is available unless the test specifically checks a network failure.
- The map container has a visible, non-zero width and height.

## TC-MAP-001 – Verify map initialization

**Priority:** High  
**Technique:** Positive testing

**Steps**
1. Open the ATLAS application.
2. Wait for the map style and tiles to load.

**Expected result**
- The map is rendered inside the intended container.
- A loading indicator is removed after successful loading.
- No uncaught application error appears in the browser console.

## TC-MAP-002 – Verify dark map style

**Priority:** Medium  
**Technique:** Visual / acceptance testing

**Steps**
1. Open the ATLAS application.
2. Wait for the map style to load.
3. Inspect the map appearance.

**Expected result**
- The configured dark style is displayed.
- Map labels and geographic features remain sufficiently distinguishable.
- Map attribution is available and legible.

## TC-MAP-003 – Verify zoom in

**Priority:** High  
**Technique:** Positive testing

**Steps**
1. Open the ATLAS application.
2. Record the initial zoom level, if available.
3. Use the map's zoom-in control.
4. Repeat the action.

**Expected result**
- The map zooms closer after each valid action.
- The map remains responsive and does not become blank.

## TC-MAP-004 – Verify zoom out

**Priority:** High  
**Technique:** Positive and boundary testing

**Steps**
1. Open the ATLAS application.
2. Use the zoom-out control repeatedly.
3. Continue until the configured minimum zoom is reached.

**Expected result**
- The map zooms farther out.
- The map does not go below its configured minimum zoom.

## TC-MAP-005 – Verify map dragging

**Priority:** High  
**Technique:** Positive testing

**Steps**
1. Open the ATLAS application.
2. Drag the map in different directions using a pointer.
3. Release the pointer.

**Expected result**
- The map's geographic view changes in the drag direction.
- The map remains interactive after the drag.

## TC-MAP-006 – Verify map container resizing

**Priority:** High  
**Technique:** Exploratory and compatibility testing

**Steps**
1. Open the ATLAS application at a desktop viewport.
2. Resize the browser window or change the surrounding layout width.
3. Observe the map.
4. Repeat at a narrower viewport.

**Expected result**
- The map resizes to match its container.
- No persistent blank areas, clipping or distorted rendering are visible.
- Map controls remain usable.

## TC-MAP-007 – Verify map cleanup on component unmount

**Priority:** High  
**Technique:** Lifecycle / integration testing

**Steps**
1. Open the ATLAS application.
2. Fulfill a condition that unmounts the map component.
3. Inspect the browser console.

**Expected result**
- The map initializes when mounted and is removed when unmounted.
- The page displays one functioning map.
- No duplicate controls, duplicated canvases or lifecycle-related errors accumulate.

## TC-MAP-008 – Verify map load failure feedback

**Priority:** Medium  
**Technique:** Negative testing and error guessing

**Steps**
1. Open browser DevTools.
2. Use a controlled method to block the map style request or simulate an unavailable network.
3. Reload the page.
4. Observe the application's feedback and browser console.
5. Restore network access and reload.

**Expected result**
- The application does not silently present a successful loaded state.
- A clear error or recoverable failure state is shown when the map cannot load.
- The application remains usable outside the failed map area.
- After restoring connectivity and reloading, the map can load normally.

## TC-MAP-009 – Verify map remains usable after repeated zoom and pan

**Priority:** Medium  
**Technique:** Exploratory testing and error guessing

**Steps**
1. Open the ATLAS application.
2. Alternate between zooming in, zooming out and dragging at least ten times.
3. Observe rendering and interaction responsiveness.

**Expected result**
- The map remains interactive.
- No unexpected blank state, frozen interaction or duplicated controls appear.

## TC-MAP-010 – Verify map at supported viewport sizes

**Priority:** Medium  
**Technique:** Compatibility testing

**Steps**
1. Open the map at the project's desktop target viewport.
2. Repeat at the project's mobile target viewport using browser responsive mode.
3. Inspect map visibility and controls.

**Expected result**
- The map occupies its intended container at both viewport sizes.
- Essential map interactions remain accessible.
- No horizontal overflow is introduced by the map component.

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
