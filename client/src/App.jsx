import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from './pages/Dashboard'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute"
import { Toaster } from "react-hot-toast"
import DashboardLayout from "./layouts/DashBoardLayout"
import Monitors from "./pages/Monitors"
import MonitorDetails from "./pages/MonitorDeatils";
import Incidents from "./pages/Incidents"

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/monitors" element={<Monitors />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/monitors/:id" element={<MonitorDetails />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#191919",
            color: "#fafafa",
            border: "1px solid #303030",
            borderRadius: "10px",
            fontSize: "14px",
          },
          success: {
            iconTheme: {
              primary: "#4ade80",
              secondary: "#191919",
            },
          },
          error: {
            iconTheme: {
              primary: "#f87171",
              secondary: "#191919",
            },
          },
        }}
      />
    </>
  )
}

export default App