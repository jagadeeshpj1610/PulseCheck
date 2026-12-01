import { Outlet } from "react-router-dom"
import SideBar from "../components/Sidebar"
import Header from "../components/Header"

const DashboardLayout = () => {
    return (
        <div className="min-h-screen flex bg-[#101010] text-white">

            <SideBar />

            <div className="flex flex-1 flex-col min-w-0">

                <Header />

                <main className="flex-1 p-6">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}

export default DashboardLayout