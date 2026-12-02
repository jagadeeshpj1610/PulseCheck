import { useState } from "react"
import toast from "react-hot-toast"
import { toggleMonitorStatus, deleteMonitor } from "../services/monitorService"

const useMonitorActions = (fetchMonitors) => {
    const [togglingId, setTogglingId] = useState(null)
    const [monitorToDelete, setMonitorToDelete] = useState(null)
    const [deleting, setDeleting] = useState(false)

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

    const handleDeleteClick = (monitor) => {
        setMonitorToDelete(monitor)
    }

    const handleCancelDelete = () => {
        if (deleting) return

        setMonitorToDelete(null)
    }

    const handleConfirmDelete = async () => {
        if (!monitorToDelete || deleting) return

        setDeleting(true)

        try {
            await deleteMonitor(monitorToDelete.id)

            toast.success("Monitor deleted successfully")

            setMonitorToDelete(null)

            await fetchMonitors()

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete monitor"
            )
        } finally {
            setDeleting(false)
        }
    }
    return {
        togglingId,
        handleToggleStatus,
        monitorToDelete,
        deleting,
        handleDeleteClick,
        handleConfirmDelete,
        handleCancelDelete
    }
}

export default useMonitorActions