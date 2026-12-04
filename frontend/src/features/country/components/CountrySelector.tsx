import { useState, useEffect, useRef } from "react";
import { getAllCountries } from "../services/countryService";
import type { Country } from "../types/country.types";
import Button from "../../../components/ui/Button"

type CountrySelectorProps = {
    className?: string
    onSelect: (country: Country) => void;
}

export function CountrySelector({ className, onSelect }: CountrySelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const countries = getAllCountries();

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    function handleSelect(country: Country) {
        setSelectedCountry(country);
        onSelect(country);
        setIsOpen(false);
    }

    return (
        <div ref={dropdownRef} className="relative">
            <Button
                text={selectedCountry?.name === undefined ? "Select country" : `Selected country: ${selectedCountry?.name}`}
                className={`${className} flex items-center justify-between gap-3`}
                onClick={() => setIsOpen((previous) => !previous)}
            />

            {isOpen && (
                <ul
                    role="listbox"
                    aria-label="Available countries"
                    className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full min-w-48 overflow-y-auto no-scrollbar rounded-lg border border-gray-700 bg-gray-800 shadow-xl"
                >
                    {countries.map((country) => (
                        <li
                            key={country.isoCode}
                            role="option"
                            aria-selected={
                                selectedCountry?.isoCode === country.isoCode
                            }
                        >
                            <button
                                type="button"
                                onClick={() => handleSelect(country)}
                                className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-700 cursor-pointer ${
                                    selectedCountry?.isoCode === country.isoCode ? "text-white" : "text-gray-300"
                                }`}
                            >
                                {country.name}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}