# Test Execution – Map Foundation – Run 001

- **Execution date/time:** 02/12/2026 14:44
- **Tester:** Burnete Darius
- **Build / Git commit:** T_Exec - Map_Foundation_001
- **OS:** Windows 10
- **Browser/version:** Chrome
- **Viewport:** Desktop

| Test case ID | Status |                                        Actual result                                        | Evidence Path | Defect ID |
|--------------|--------|---------------------------------------------------------------------------------------------|---------------|-----------|
|  TC-MAP-001  |  PASS  |                 The map loaded successfully and displayed the dark style                    |               |           |
|  TC-MAP-002  |  PASS  |                           The dark style displayed successfully                             |               |           |
|  TC-MAP-003  |  PASS  |                The map zoomed in upon valid action and remained responsive                  |               |           |
|  TC-MAP-004  |  PASS  |                      The map zoomed out in accordance to valid action                       |               |           |
|  TC-MAP-005  |  PASS  |              The map drags accordingly to the pointer and remains responsive                |               |           |
|  TC-MAP-006  |  PASS  |                 The map resizes along with its container remaining usable                   |               |           |
|  TC-MAP-007  |  PASS  |                      The map is initialized and removed accordingly                         |               |           |
|  TC-MAP-008  |  PASS  |        The rest of the app remains usable while the map dispays clear error message         |               |           |
|  TC-MAP-009  |  PASS  |          The map remains interactive after repeated zoom-ins, zoom-outs adn pans            |               |           |
|  TC-MAP-010  |  FAIL  | The map occupies its intended container but does not occupy the appropriate space on mobile |               |           |

## Execution notes

**TC-MAP-002 Deviation:** No labels are displayed except countries, cities, highways and streets, and are to be added and handled in future features.
**TC-MAP-010 Observation:** The app is desktop first, thus the mobile layout and responsiveness do not exist, intentionally.

Add observations, environment issues and deviations from the planned steps here.

## Summary

- Passed: 9
- Failed: 1
- Blocked: 0
- Not run: 0

These are initial statuses, not test results. Update this summary after execution.
