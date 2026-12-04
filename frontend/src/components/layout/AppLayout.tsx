import { useState } from "react";
import Header from './Header';
import MapViewer from "./MapViewer"
import { SidebarTop, SidebarBottom } from "./Sidebar"
import type { Country } from "../../features/country/types/country.types";

const childBorder = "border border-gray-800 rounded-xl border-2";

export default function AppLayout() {
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [selectionVersion, setSelectionVersion] = useState(0);

    function handleCountrySelect(country: Country) {
        setSelectedCountry(country);
        setSelectionVersion((version) => version + 1);
    }

    return (
        <div className="grid h-[calc(100vh-2rem)] grid-cols-12 grid-rows-18 gap-4 m-4 min-h-0 min-w-0">
            <Header className={ childBorder } onCountrySelect={ handleCountrySelect } />
            <SidebarTop className={ childBorder } />
            <MapViewer className={ childBorder } selectedCountry={ selectedCountry } selectionVersion={ selectionVersion } />
            <SidebarBottom className={ childBorder } />
        </div>
    )
}

