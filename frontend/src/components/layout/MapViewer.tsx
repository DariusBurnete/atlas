import { MapView } from "../../features/map/components/MapView"
import type { Country } from "../../features/country/types/country.types";

type MapViewerProps = {
    className?: string
    selectedCountry: Country | null
    selectionVersion: number
};

export default function MapViewer({ className, selectedCountry, selectionVersion }: MapViewerProps) {
    return (
        <div className={ `col-span-9 row-span-16 min-h-0 min-w-0 ${className}` }>
            <MapView className=" h-full min-h-0 rounded-xl " selectedCountry={ selectedCountry } selectionVersion={ selectionVersion } />
        </div>
    )
}