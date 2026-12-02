import type { MapConfiguration, MapCoordinates } from "../types/map.types";

export const DEFAULT_MAP_CENTER: MapCoordinates = { lng: 25.0, lat: 45.9 }; 
export const DEFAULT_MAP_ZOOM = 4.2;
export const MIN_MAP_ZOOM = 1.5;
export const MAX_MAP_ZOOM = 18;

export const MAP_STYLE = "https://tiles.stadiamaps.com/styles/alidade_smooth_dark.json";

export function createMapConfiguration(
  container: HTMLElement,
): MapConfiguration {
  return {
    container,
    style: MAP_STYLE,
    center: DEFAULT_MAP_CENTER,
    zoom: DEFAULT_MAP_ZOOM,
    minZoom: MIN_MAP_ZOOM,
    maxZoom: MAX_MAP_ZOOM,
    attributionControl: {},
  };
}
