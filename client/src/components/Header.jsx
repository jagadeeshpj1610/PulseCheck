import { useLocation } from "react-router-dom"
import { ChevronRight, User } from "lucide-react"
import { useAuth } from "../context/AuthContext"

const Header = () => {
    const location = useLocation()
    const { user } = useAuth()

    const pageTitles = {
        "/dashboard": "Overview",
        "/monitors": "Monitors"
    }

    const pageTitle = pageTitles[location.pathname] || "Workspace"

    return (
        <header className="h-16 shrink-0 flex items-center justify-between px-6 border-b border-[#303030] bg-[#101010]">

            <div className="flex items-center gap-2 text-sm">
                <span className="text-neutral-500">
                    Workspace
                </span>

                <ChevronRight size={15} className="text-neutral-600" />

                <span className="font-medium text-neutral-200">
                    {pageTitle}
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