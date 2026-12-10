import { useState, useEffect } from "react";
import { getMonitors } from "../services/monitorService";
import toast from "react-hot-toast";
import { Activity, PlayCircle, PauseCircle, Plus, Pencil, ChevronLeft, ChevronRight, Trash2, Clock, Play, Pause, LoaderCircle, CircleAlert, RefreshCw } from "lucide-react"
import MonitorModal from "../components/MonitorModal";
import useMonitorActions from "../hooks/useMonitorActions";
import ConfirmDialogue from "../components/ConfirmDialogue";
import { getDashboardSummary } from "../services/dashboardService";
import { Link } from "react-router-dom";

const PAGE_SIZE = 20;

const Monitors = () => {
    const [monitors, setMonitors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedMonitor, setSelectedMonitor] = useState(null)
    const [page, setPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [monitorStats, setMonitorStats] = useState(null);

    const fetchMonitors = async () => {
        setLoading(true);
        setError("");

        try {
            const [monitorsRes, summaryRes] = await Promise.all([
                getMonitors({
                    limit: PAGE_SIZE + 1,
                    offset: (page - 1) * PAGE_SIZE
                }),
                getDashboardSummary()
            ]);

            const data = monitorsRes.data;

            if (data.length === 0 && page > 1) {
                setPage(page - 1);
                return;
            }

            setMonitors(data.slice(0, PAGE_SIZE));
            setHasNextPage(data.length > PAGE_SIZE);
            setMonitorStats(summaryRes.data.monitors);

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Failed to fetch monitors";

            setError(message);
            toast.error(message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMonitors()
    }, [page])

    const { togglingId, handleToggleStatus, monitorToDelete, deleting, handleDeleteClick, handleConfirmDelete, handleCancelDelete } = useMonitorActions(fetchMonitors)
    const totalMonitors = monitorStats?.total ?? 0;
    const activeMonitors = monitorStats?.active ?? 0;
    const pausedMonitors = monitorStats?.paused ?? 0;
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
    const desktopGrid = "xl:grid-cols-[minmax(0,2fr)_0.7fr_0.7fr_1fr_120px]";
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
                    onClick={handleCreate}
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
                    <div>
                        {/* Desktop column headings */}
                        <div
                            className={`hidden xl:grid ${desktopGrid}
        items-center gap-4 px-5 py-4
        bg-[#171717] text-sm font-medium text-neutral-400`}
                        >
                            {["Monitor", "Method", "Interval", "Status", "Actions"].map(
                                (heading) => (
                                    <span key={heading}>{heading}</span>
                                )
                            )}
                        </div>

                        <ul className="divide-y divide-[#303030]">
                            {monitors.map((monitor) => (
                                <li
                                    key={monitor.id}
                                    className={`grid grid-cols-[auto_minmax(0,1fr)_auto]
                                    ${desktopGrid} items-center
                                    gap-x-2 gap-y-1 p-3
                                    xl:px-5 xl:py-4 xl:gap-4
                                    hover:bg-[#202020] transition-colors`}
                                >

                                    <div className="col-span-2 col-start-1 row-start-1 min-w-0 xl:col-span-1">
                                        <Link
                                            to={`/monitors/${monitor.id}`}
                                            className="font-medium text-neutral-100 hover:text-violet-400 transition-colors"
                                        >
                                            {monitor.name}
                                        </Link>

                                        <p
                                            title={monitor.url}
                                            className="text-xs text-neutral-400 mt-1 truncate"
                                        >
                                            {monitor.url}
                                        </p>
                                    </div>

                                    <div className="row-start-2 col-start-1
    justify-self-start
    xl:row-start-1 xl:col-start-2">
                                        <span className="text-xs xl:text-sm bg-[#292929] px-2 py-1 rounded">
                                            {monitor.method}
                                        </span>
                                    </div>

                                    <div className="row-start-2 col-start-2
    xl:row-start-1 xl:col-start-3
    flex items-center gap-1
    text-xs xl:text-sm text-neutral-400">

                                        <Clock size={13} className="shrink-0 xl:hidden" />

                                        <span>{monitor.interval_seconds}s</span>
                                    </div>

                                    <div className="row-start-1 col-start-3 justify-self-end self-start xl:col-start-4 xl:justify-self-start xl:self-center">
                                        <div className="flex items-center gap-1.5">
                                            <span
                                                className={`w-2 h-2 shrink-0 rounded-full ${monitor.is_active
                                                    ? "bg-green-400"
                                                    : "bg-neutral-500"
                                                    }`}
                                            />

                                            <span
                                                className={`text-xs xl:text-sm font-medium ${monitor.is_active
                                                    ? "text-green-400"
                                                    : "text-neutral-400"
                                                    }`}
                                            >
                                                {monitor.is_active ? "Active" : "Paused"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="row-start-2 col-start-3 xl:row-start-1 xl:col-start-5 flex items-center justify-end xl:justify-start gap-0 xl:gap-1">
                                        <button
                                            type="button"
                                            onClick={() => handleToggleStatus(monitor)}
                                            disabled={togglingId !== null}
                                            title={monitor.is_active ? "Pause monitor" : "Resume monitor"}
                                            aria-label={monitor.is_active ? "Pause monitor" : "Resume monitor"}
                                            className="p-3 rounded-lg text-neutral-400 hover:bg-[#303030] hover:text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
                                            onClick={() => handleEdit(monitor)}
                                            className="p-3 rounded-lg text-neutral-400 hover:bg-[#303030] hover:text-violet-400 transition-colors cursor-pointer"
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteClick(monitor)}
                                            disabled={deleting || togglingId !== null}
                                            title="Delete monitor"
                                            aria-label="Delete monitor"
                                            className="p-3 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </li>
                            ))}
                            <div className="flex items-center justify-between gap-3 border-t border-[#303030] px-4 py-3">

                                <p className="text-xs sm:text-sm text-neutral-400">
                                    Showing {(page - 1) * PAGE_SIZE + 1}
                                    {"–"}
                                    {(page - 1) * PAGE_SIZE + monitors.length}
                                </p>

                                <div className="flex items-center gap-2">

                                    <button
                                        type="button"
                                        aria-label="Previous page"
                                        disabled={page === 1 || loading || deleting || togglingId !== null}
                                        onClick={() => setPage(prev => prev - 1)}
                                        className="rounded-lg border border-neutral-700 p-2
            hover:bg-neutral-800 cursor-pointer
            disabled:opacity-40 disabled:cursor-not-allowed"
                                    >
                                        <ChevronLeft size={16} />
                                    </button>

                                    <span className="text-sm text-neutral-400">
                                        Page {page}
                                    </span>

                                    <button
                                        type="button"
                                        aria-label="Next page"
                                        disabled={!hasNextPage || loading || deleting || togglingId !== null}
                                        onClick={() => setPage(prev => prev + 1)}
                                        className="rounded-lg border border-neutral-700 p-2
            hover:bg-neutral-800 cursor-pointer
            disabled:opacity-40 disabled:cursor-not-allowed"
                                    >
                                        <ChevronRight size={16} />
                                    </button>

                                </div>
                            </div>
                        </ul>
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