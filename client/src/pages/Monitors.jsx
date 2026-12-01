import { useState, useEffect } from "react";
import { getMonitors } from "../services/monitorService";
import toast from "react-hot-toast";
import { Activity, PlayCircle, PauseCircle, Plus } from "lucide-react"

const Monitors = () => {
    const [monitors, setMonitors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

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
                    className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                    <Plus size={18} />
                    Add monitor
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl border border-[#303030] bg-[#191919] p-5 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-neutral-400">
                                {stat.label}
                            </p>

                            <stat.icon
                                size={20}
                                className={stat.color}
                            />
                        </div>

                        <p className="text-3xl font-semibold">
                            {loading || error ? "—" : stat.value}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Monitors