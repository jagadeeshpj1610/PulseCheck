import { useLocation } from "react-router-dom"
import { ChevronRight, User, Menu } from "lucide-react"
import { useAuth } from "../context/AuthContext"

const Header = ({ onMenuClick }) => {
    const location = useLocation()
    const { user } = useAuth()

    const pageTitles = {
        "/dashboard": "Overview",
        "/monitors": "Monitors"
    }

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

            <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                    <p className="text-sm font-medium">
                        {user?.name || "User"}
                    </p>

                    <p className="text-xs text-neutral-500">
                        {user?.email}
                    </p>
                </div>

                <div className="w-9 h-9 rounded-full bg-[#292929] border border-[#303030] flex items-center justify-center">
                    <User size={18} className="text-neutral-300" />
                </div>
            </div>

        </header>
    )
}

export default Header