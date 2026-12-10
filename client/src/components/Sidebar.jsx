
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ConfirmDialogue from "./ConfirmDialogue";
import { useState } from "react";
import { Activity, LayoutDashboard, LogOut, X, User, TriangleAlert } from "lucide-react";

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
    },
    {
    name: "Incidents",
    path: "/incidents",
    icon: TriangleAlert
}
]


const SideBar = ({ isOpen, onClose }) => {
    const { user, logout } = useAuth()
    const [showLogoutModal, setShowLogoutModal] = useState(false)

    const handleLogout = () => {
        setShowLogoutModal(false)
        onClose()
        logout()
    }
    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0
        bg-[#171717] border-r border-[#303030] flex flex-col
        transition-transform duration-300 ease-in-out
        md:static md:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="flex items-center gap-3 px-6 py-7">
                    <Activity size={26} className="text-violet-400" />

                    <span className="text-xl font-semibold tracking-tight">
                        PulseCheck
                    </span>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="ml-auto md:hidden text-neutral-400 hover:text-white cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>
                <nav className="flex-1 px-3 space-y-1">

                    <p className="px-3 mb-3 text-xs font-medium tracking-wider text-neutral-500 uppercase">
                        Workspace
                    </p>

                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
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
                    <div className="flex items-center gap-3 px-3 py-3">

                        <div className="h-10 w-10 shrink-0 rounded-full bg-[#292929] border border-[#303030] flex items-center justify-center">
                            <User size={18} className="text-neutral-300" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-neutral-100">
                                {user?.name || "User"}
                            </p>

                            <p className="truncate text-xs text-neutral-500">
                                {user?.email}
                            </p>
                        </div>

                    </div>
                    <button
                        type="button"
                        onClick={() => setShowLogoutModal(true)}
                        className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-sm text-neutral-400 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
                    >
                        <LogOut size={19} />

                        Log out
                    </button>
                </div>
            </aside>
            {showLogoutModal && (
                <ConfirmDialogue
                    title="Log out?"
                    description="Are you sure you want to log out of your PulseCheck account?"
                    confirmText="Log out"
                    loadingText="Logging out..."
                    icon={LogOut}
                    onConfirm={handleLogout}
                    onClose={() => setShowLogoutModal(false)}
                />
            )}
        </>
    )
}

export default SideBar