import type { MapConfiguration } from "../types/map.types";

export const DEFAULT_MAP_CENTER: [number, number] = [25.0, 45.9]; 
export const DEFAULT_MAP_ZOOM = 4.2;
export const MIN_MAP_ZOOM = 1.5;
export const MAX_MAP_ZOOM = 18;

export const DARK_MAP_STYLE = "https://tiles.openfreemap.org/styles/dark";

export function createMapConfiguration(
  container: HTMLElement,
): MapConfiguration {
  return {
    container,
    style: DARK_MAP_STYLE,
    center: DEFAULT_MAP_CENTER,
    zoom: DEFAULT_MAP_ZOOM,
    minZoom: MIN_MAP_ZOOM,
    maxZoom: MAX_MAP_ZOOM,
    attributionControl: {},
  };
}
