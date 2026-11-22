import { MagnifyingGlassIcon } from "@heroicons/react/24/solid" 
import Button from "./Button"

const headerButtonp1 = "p-1 border-gray-700 bg-gray-800 hover:bg-gray-700";

export default function Searchbar() {
    return (
        <div className="flex items-center gap-2 text-gray-50 border rounded-lg border-gray-700 bg-gray-800 p-1 focus-within:border-gray-50 transition-colors">
            <MagnifyingGlassIcon className="size-4" />
            <input type="search" className="focus:outline-0 [&::-webkit-search-cancel-button]:hidden" placeholder="Search" required />
            <Button text={ "Search" } className={ headerButtonp1 } />
        </div>
    )
}