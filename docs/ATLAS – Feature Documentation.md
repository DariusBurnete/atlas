# ATLAS – Code Documentation

## Map feature

### MapView.tsx

The component that creates and manages the MapLibre map.

- **Initialization:** inside `useEffect`, it creates the map on the container `div` (held in a ref). The ref is needed because MapLibre draws into a real DOM element.
- **Navigation control:** adds zoom buttons and a compass at the top-right.
- **Load state:** listens to MapLibre's `load` and `error` events and updates `loadState`. The overlay uses `pointer-events-none` so it never blocks the map.
- **ResizeObserver:** calls `map.resize()` whenever the container size changes. This is needed because the map sits in a CSS grid cell and MapLibre does not detect container resizes on its own.
- **Cleanup:** on unmount it disconnects the observer, removes the event listeners and calls `map.remove()`. This frees WebGL resources.

## 