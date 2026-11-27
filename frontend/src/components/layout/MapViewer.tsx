import { MapView } from "../../features/map/components/MapView"

type MapViewerProps = {
    className?: string;
};

export default function MapViewer({ className = "" }: MapViewerProps) {
    return (
        <div className={ `col-span-9 row-span-16 min-h-0 min-w-0 ${className}` }>
            <MapView className=" h-full min-h-0 rounded-xl "/>
        </div>
    )
}