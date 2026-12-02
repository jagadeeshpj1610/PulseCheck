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
        <div className="min-h-screen flex bg-[#101010] text-white">

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={handleCloseSidebar}
            />

            <div className="flex flex-1 flex-col min-w-0">

                <Header onMenuClick={handleOpenSidebar} />

                <main className="flex-1 min-w-0 p-4 md:p-6">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}

export default DashboardLayout