
import { NavLink } from "react-router-dom";
import { Activity, LayoutDashboard, TriangleAlert, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext";

const navItems = [
    {
        name: "Overview",
        path: "/dashboard",
        icon: LayoutDashboard
    },
    {
        name: "Monitors",
        path: "/monitors",
        icon: Activity
    }
]


const SideBar = () => {
    const { logout } = useAuth()
    return (
        <aside className="w-64 shrink-0 min-h-screen bg-[#171717] border-r border-[#303030] flex flex-col">
            <div className="flex items-center gap-3 px-6 py-7">
                <Activity size={26} className="text-violet-400" />

                <span className="text-xl font-semibold tracking-tight">
                    PulseCheck
                </span>
            </div>
            <nav className="flex-1 px-3 space-y-1">

                <p className="px-3 mb-3 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                    Workspace
                </p>

                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${isActive
                                ? "bg-[#292929] text-violet-400"
                                : "text-neutral-400 hover:bg-[#222222] hover:text-white"
                            }`
                        }
                    >
                        <item.icon size={19} />
                        {item.name}
                    </NavLink>
                ))}

            </nav>
            <div className="border-t border-[#303030] p-3">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-sm text-neutral-400 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
                >
                    <LogOut size={19} />
                    Log out
                </button>
            </div>
        </aside>
    )
}

export default SideBar