import { countries } from "../data/countries";
import type { Country } from "../types/country.types";

export function getAllCountries(): readonly Country[] {
    return countries;
}

export function getCountryByCode( isoCode: string ): Country | undefined {
    const normalizedCode = isoCode.trim().replace(/[-_]/g, '').toUpperCase();
    return countries.find((country) => country.isoCode === normalizedCode);
}