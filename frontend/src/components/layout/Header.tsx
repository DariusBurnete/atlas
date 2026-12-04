import Button from "../ui/Button"
import Searchbar from '../ui/Input';
import { CountrySelector } from "../../features/country/components/CountrySelector";
import type { Country } from "../../features/country/types/country.types";

const headerButton = "p-2 border-gray-700 bg-gray-800 hover:bg-gray-700";

type HeaderProps = {
    className?: string
    onCountrySelect: (country: Country) => void
}

export default function Header({className, onCountrySelect}: HeaderProps) {
    return (
        <div className={ `flex col-span-9 row-span-2 p-4 items-center justify-between ${className}` }>
            <div className="flex gap-4">
                <CountrySelector className={ headerButton } onSelect={onCountrySelect} />
                <Button text={ "Filter" } className={ headerButton }  />
            </div>
            <Searchbar />
        </div>
    )
}