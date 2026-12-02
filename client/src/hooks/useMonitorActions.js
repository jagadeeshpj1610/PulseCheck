import { useState } from "react"
import toast from "react-hot-toast"
import { toggleMonitorStatus } from "../services/monitorService"

const useMonitorActions = (fetchMonitors) => {
    const [togglingId, setTogglingId] = useState(null)

    const handleToggleStatus = async (monitor) => {
        if (togglingId !== null) return

        setTogglingId(monitor.id)

        const newStatus = !monitor.is_active

        try {
            await toggleMonitorStatus(monitor.id, newStatus)

            toast.success(
                newStatus
                    ? "Monitor resumed successfully"
                    : "Monitor paused successfully"
            )

            await fetchMonitors()

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to update monitor status"
            )
        } finally {
            setTogglingId(null)
        }
    }

    return {
        togglingId,
        handleToggleStatus
    }
}

export default useMonitorActions