import { Outlet } from "react-router-dom"
import SideBar from "../components/Sidebar"
import Header from "../components/Header"
import { useState } from "react"

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSideBarOpen] = useState(false)

    const handleOpenSidebar = () => {
        setIsSideBarOpen(true)
    }
    const handleCloseSidebar = () => {
        setIsSideBarOpen(false)
    }
    return (
        <div className="h-dvh flex overflow-hidden bg-[#101010] text-white">

            <SideBar
                isOpen={isSidebarOpen}
                onClose={handleCloseSidebar}
            />

            <div className="flex flex-1 flex-col min-w-0 overflow-hidden">

                <Header onMenuClick={handleOpenSidebar} />

                <main className="flex-1 min-h-0 min-w-0 overflow-y-auto p-4">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}

export default DashboardLayout