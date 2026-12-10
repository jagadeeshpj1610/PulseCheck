import { useLocation, useNavigate } from "react-router-dom"
import { ChevronRight, Menu, Plus } from "lucide-react"

const Header = ({ onMenuClick }) => {
    const location = useLocation()
    const navigate = useNavigate()
    const pageTitles = {
        "/dashboard": "Overview",
        "/monitors": "Monitors",
        "/incidents": "Incidents"
    };

    const pageTitle = pageTitles[location.pathname] || "Workspace"

    return (
        <header className="h-16 shrink-0 flex items-center justify-between gap-3 px-4 md:px-6 border-b border-[#303030] bg-[#101010]">

            <div className="flex items-center gap-3 min-w-0">

                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open sidebar"
                    className="md:hidden p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 cursor-pointer"
                >
                    <Menu size={22} />
                </button>

                <div className="hidden md:flex items-center gap-2 text-sm">
                    <span className="text-neutral-400">Workspace</span>

                    <ChevronRight size={16} className="text-neutral-500" />

                    <span className="font-medium">{pageTitle}</span>
                </div>

                <span className="md:hidden font-semibold">
                    PulseCheck
                </span>

            </div>
            {location.pathname === "/dashboard" && (
                <button
                    type="button"
                    onClick={() => navigate("/monitors")}
                    className="flex shrink-0 items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                    <Plus size={16} />
                    Add monitor
                </button>
            )}

        </header>
    )
}

export default Header