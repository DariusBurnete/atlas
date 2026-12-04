import { useEffect, useRef, useState } from "react";
import { Map as MapLibreMap, NavigationControl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

import { createMapConfiguration } from "../services/mapService";
import type { MapLoadState } from "../types/map.types";
import type { Country } from "../../country/types/country.types";

type MapViewProps = {
  className?: string
  selectedCountry: Country | null
  selectionVersion: number
};

export function MapView({ className, selectedCountry, selectionVersion }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [loadState, setLoadState] = useState<MapLoadState>("loading");

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    setLoadState("loading");

    const map = new MapLibreMap(createMapConfiguration(container));
    mapRef.current = map;

    map.addControl(
      new NavigationControl({
        showCompass: true,
        showZoom: true,
        visualizePitch: true,
      }),
      "top-right",
    );

    const handleLoad = () => setLoadState("loaded");
    const handleError = () => setLoadState("error");

    map.on("load", handleLoad);
    map.on("error", handleError);

    const resizeObserver = new ResizeObserver(() => {
      map.resize();
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.off("load", handleLoad);
      map.off("error", handleError);
      map.remove();

      if (mapRef.current === map) {
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if(!mapRef.current || !selectedCountry) {
      return;
    }

    mapRef.current.flyTo({
      center: selectedCountry.center,
      zoom: selectedCountry.defaultZoom,
      essential: true
    });
  }, [selectedCountry, selectionVersion]);

  return (
    <section
      aria-label="Interactive map"
      className={`relative h-full min-h-105 w-full overflow-hidden rounded-xl bg-slate-950 ${className}`}
    >
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {loadState === "loading" && (
        <div
          role="status"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-slate-950/70 text-sm text-slate-200"
        >
          Loading map…
        </div>
      )}

      {loadState === "error" && (
        <div
          role="alert"
          className="absolute inset-x-4 bottom-4 z-10 rounded-lg border border-red-400/30 bg-slate-900/95 p-3 text-sm text-red-200"
        >
          The map could not be loaded. Check your internet connection and try
          refreshing the page.
        </div>
      )}
    </section>
  );
}
