import Button from "../ui/Button"
import Searchbar from '../ui/Input';

const headerButton = "p-2 border-gray-700 bg-gray-800 hover:bg-gray-700";

export default function Header({ className = "" }) {
    return (
        <div className={ `flex col-span-9 row-span-2 p-4 items-center justify-between ${className}` }>
            <div className="flex gap-4">
                <Button text={ "Select country" } className={ headerButton } />
                <Button text={ "Filter" } className={ headerButton }  />
            </div>
            <Searchbar />
        </div>
    )
}