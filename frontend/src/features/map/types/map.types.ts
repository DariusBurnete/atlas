import type { MapOptions } from "maplibre-gl";

export type MapCoordinates = {
  lng: number;
  lat: number;
};

export type MapConfiguration = Pick<
  MapOptions,
  "container" | "style" | "center" | "zoom" | "minZoom" | "maxZoom" | "attributionControl"
>;

export type MapLoadState = "loading" | "loaded" | "error";
