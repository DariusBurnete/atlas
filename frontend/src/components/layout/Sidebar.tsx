import CurvedLine from '../ui/SidebarSeparatorSvg'
import Button from '../ui/Button'

const gridConfig = "col-span-3 row-span-9";
const sidebarButton = "border-0 basis-1/2 z-1 p-4";

export function SidebarTop({ className = "" }) {
    return (
        <div className={ `${gridConfig}  ${className}` }>
            <CurvedLine />
            <div className="flex flex-row py-0 xl:py-3 px-4 gap-8">
                <Button text={ "Selected Attractions" } className={sidebarButton} />
                <Button text={ "Trips List" } className={sidebarButton} />
            </div>
        </div>
    )
}

export function SidebarBottom({ className = "" }) {
    return (
        <div className={ `${gridConfig} ${className}` }>
            04
        </div>
    )
}