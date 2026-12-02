import type { MapCoordinates } from "../../map/types/map.types";

export type Country = {
    isoCode: string;
    name: string;
    center: MapCoordinates;
    defaultZoom: number;
}