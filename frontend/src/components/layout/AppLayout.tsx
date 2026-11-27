import Header from "./Header"
import MapViewer from "./MapViewer"
import { SidebarTop, SidebarBottom } from "./Sidebar"

const childBorder = "border border-gray-800 rounded-xl border-2";

export default function AppLayout() {
    return (
        <div className="grid h-[calc(100vh-2rem)] grid-cols-12 grid-rows-18 gap-4 m-4 min-h-0 min-w-0">
            <Header className={ childBorder } />
            <SidebarTop className={ childBorder } />
            <MapViewer className={ childBorder } />
            <SidebarBottom className={ childBorder } />
        </div>
    )
}

