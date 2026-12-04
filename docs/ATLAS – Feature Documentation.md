# ATLAS – Code Documentation

## Map feature

### MapView.tsx

The component that creates and manages the MapLibre map.

- **Initialization:** inside `useEffect`, it creates the map on the container `div` (held in a ref). The ref is needed because MapLibre draws into a real DOM element.
- **Navigation control:** adds zoom buttons and a compass at the top-right.
- **Load state:** listens to MapLibre's `load` and `error` events and updates `loadState`. The overlay uses `pointer-events-none` so it never blocks the map.
- **ResizeObserver:** calls `map.resize()` whenever the container size changes. This is needed because the map sits in a CSS grid cell and MapLibre does not detect container resizes on its own.
- **Cleanup:** on unmount it disconnects the observer, removes the event listeners and calls `map.remove()`. This frees WebGL resources.

## Country feature

### CountrySelector.tsx

- **Country data:** retrieves the available countries using `getAllCountries()` from countryService.
- **Dropdown toggle:** opens and closes the custom dropdown when the selector button is clicked.
- **Country selection:** when a country is selected, updates the local selection state, calls the onSelect callback to notify the parent component, and closes the dropdown.
- **Outside click:** uses a document-level mousedown event listener to close the dropdown when the user clicks outside it. The listener is removed on cleanup.
- **Scrollable list:** limits the dropdown height and enables vertical scrolling when the country list exceeds the available space.