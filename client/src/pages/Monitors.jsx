import { useState, useEffect } from "react";
import { getMonitors } from "../services/monitorService";
import toast from "react-hot-toast";
import { Activity, PlayCircle, PauseCircle, Plus, Pencil, Trash2, Play, Pause, LoaderCircle, CircleAlert, RefreshCw } from "lucide-react"
import MonitorModal from "../components/MonitorModal";
import useMonitorActions from "../hooks/useMonitorActions";
import ConfirmDialogue from "../components/ConfirmDialogue";

const Monitors = () => {
    const [monitors, setMonitors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedMonitor, setSelectedMonitor] = useState(null)

    const fetchMonitors = async () => {
        setLoading(true)
        setError("")
        try {
            const response = await getMonitors()
            setMonitors(response.data)
        } catch (error) {
            const message = error.response?.data?.message || "Failed to fetch monitors"
            setError(message)
            toast.error(message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMonitors()
    }, [])

    const { togglingId, handleToggleStatus, monitorToDelete, deleting, handleDeleteClick, handleConfirmDelete, handleCancelDelete } = useMonitorActions(fetchMonitors)

    const totalMonitors = monitors.length

    const activeMonitors = monitors.filter(
        (monitor) => monitor.is_active
    ).length

    const pausedMonitors = totalMonitors - activeMonitors
    const stats = [
        {
            label: "Total monitors",
            value: totalMonitors,
            icon: Activity,
            color: "text-violet-400"
        },
        {
            label: "Active monitors",
            value: activeMonitors,
            icon: PlayCircle,
            color: "text-green-400"
        },
        {
            label: "Paused monitors",
            value: pausedMonitors,
            icon: PauseCircle,
            color: "text-neutral-400"
        }
    ]
    const handleCreate = () => {
        setSelectedMonitor(null)
        setIsModalOpen(true)
    }

    const handleEdit = (monitor) => {
        setSelectedMonitor(monitor)
        setIsModalOpen(true)
    }

    const handleClose = () => {
        setIsModalOpen(false)
        setSelectedMonitor(null)
    }
    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Monitors
                    </h1>

                    <p className="text-sm text-neutral-400">
                        Manage and track your API endpoints.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => handleCreate}
                    className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                    <Plus size={18} />
                    Add monitor
                </button>
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl border border-[#303030] bg-[#191919]
                        p-3 md:p-4 flex flex-col-reverse lg:flex-row
                        lg:items-center lg:justify-between gap-2"
                    >
                        <div className="min-w-0 space-y-1">
                            <p className="text-xs md:text-sm text-neutral-400">
                                {stat.label}
                            </p>

                            <h2 className="text-xl md:text-2xl font-semibold">
                                {loading || error ? "—" : stat.value}
                            </h2>
                        </div>

                        <div className={`w-fit rounded-lg bg-white/5 p-2 ${stat.color}`}>
                            <stat.icon size={20} />
                        </div>
                    </div>
                ))}
            </div>
            <div className="rounded-xl border border-[#303030] bg-[#191919] overflow-hidden">

                <div className="px-5 py-4 border-b border-[#303030]">
                    <h2 className="text-lg font-semibold">
                        All monitors
                    </h2>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <LoaderCircle
                            size={30}
                            className="animate-spin text-violet-400"
                        />

                        <p className="text-sm text-neutral-400">
                            Loading monitors...
                        </p>
                    </div>

                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <CircleAlert
                            size={32}
                            className="text-red-400"
                        />

                        <p className="font-medium">
                            Failed to load monitors
                        </p>

                        <p className="text-sm text-neutral-400">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={fetchMonitors}
                            className="flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-2 text-sm hover:bg-neutral-800 cursor-pointer"
                        >
                            <RefreshCw size={15} />
                            Try again
                        </button>
                    </div>

                ) : monitors.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <Activity
                            size={36}
                            className="text-neutral-500"
                        />

                        <h3 className="font-medium">
                            No monitors yet
                        </h3>

                        <p className="text-sm text-neutral-400">
                            Add your first monitor to start tracking your APIs.
                        </p>
                    </div>

                ) : (
                    <div className="overflow-x-auto">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-[#171717] text-neutral-400">
                                    <tr>
                                        {["Monitor", "Method", "Interval", "Status", "Actions"].map(
                                            (heading) => (
                                                <th
                                                    key={heading}
                                                    className="px-5 py-4 font-medium"
                                                >
                                                    {heading}
                                                </th>
                                            )
                                        )}
                                    </tr>
                                </thead>

                                <tbody>
                                    {monitors.map((monitor) => (
                                        <tr
                                            key={monitor.id}
                                            className="border-t border-[#303030] hover:bg-[#202020] transition-colors"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="font-medium text-white">
                                                    {monitor.name}
                                                </p>

                                                <p className="text-xs text-neutral-400 mt-1 max-w-xs truncate">
                                                    {monitor.url}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4">
                                                {monitor.method}
                                            </td>

                                            <td className="px-5 py-4 text-neutral-400">
                                                {monitor.interval_seconds}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`w-2 h-2 rounded-full ${monitor.is_active
                                                            ? "bg-green-400"
                                                            : "bg-neutral-500"
                                                            }`}
                                                    />

                                                    <span
                                                        className={`text-sm font-medium ${monitor.is_active
                                                            ? "text-green-400"
                                                            : "text-neutral-400"
                                                            }`}
                                                    >
                                                        {monitor.is_active ? "Active" : "Paused"}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleToggleStatus(monitor)}
                                                        disabled={togglingId !== null}
                                                        title={monitor.is_active ? "Pause monitor" : "Resume monitor"}
                                                        aria-label={monitor.is_active ? "Pause monitor" : "Resume monitor"}
                                                        className="p-2 rounded-lg text-neutral-400 hover:bg-[#303030] hover:text-white transition-colors cursor-pointer"
                                                    >
                                                        {togglingId === monitor.id ? (
                                                            <LoaderCircle size={17} className="animate-spin" />
                                                        ) : monitor.is_active ? (
                                                            <Pause size={17} />
                                                        ) : (
                                                            <Play size={17} />
                                                        )}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        title="Edit monitor"
                                                        aria-label="Edit monitor"
                                                        className="p-2 rounded-lg text-neutral-400 hover:bg-[#303030] hover:text-violet-400 transition-colors cursor-pointer"
                                                        onClick={() => handleEdit(monitor)}
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDeleteClick(monitor)}
                                                        disabled={deleting || togglingId !== null}
                                                        title="Delete monitor"
                                                        aria-label="Delete monitor"
                                                        className="p-2 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-50"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>

                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

            </div>
            {isModalOpen && (
                <MonitorModal
                    monitor={selectedMonitor}
                    onClose={handleClose}
                    onSuccess={fetchMonitors}
                />
            )}
            {monitorToDelete && (
                <ConfirmDialogue
                    title="Delete monitor?"
                    description={`Are you sure you want to delete "${monitorToDelete.name}"? This action cannot be undone.`}
                    confirmText="Delete monitor"
                    loading={deleting}
                    onConfirm={handleConfirmDelete}
                    onClose={handleCancelDelete}
                />
            )}
        </div>
    )
}

export default Monitors