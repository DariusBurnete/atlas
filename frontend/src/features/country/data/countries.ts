import type { Country } from "../types/country.types"

export const countries: Country[] = [
    {
        isoCode: "RO",
        name: "Romania",
        center: {
            lng: 25.0, 
            lat: 45.9
        },
        defaultZoom: 5.2
    },
    {
        isoCode: "IT",
        name: "Italy",
        center: {
            lng: 12.5, 
            lat: 42.5
        },
        defaultZoom: 4.9
    },
    {
        isoCode: "JP",
        name: "Japan",
        center: {
            lng: 138.3, 
            lat: 36.2
        },
        defaultZoom: 4.5
    }
]
