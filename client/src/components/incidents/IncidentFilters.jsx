const IncidentFilters = ({
    monitors,
    statusFilter,
    setStatusFilter,
    monitorFilter,
    setMonitorFilter
}) => {
    const statuses = [
        { label: "All", value: "ALL" },
        { label: "Open", value: "OPEN" },
        { label: "Resolved", value: "RESOLVED" }
    ];

    return (
        <div className="flex flex-wrap items-center justify-between gap-3">

            <div className="flex items-center gap-1 rounded-lg border border-neutral-800 p-1">

                {statuses.map((status) => (
                    <button
                        key={status.value}
                        onClick={() => setStatusFilter(status.value)}
                        aria-pressed={statusFilter === status.value}
                        className={`rounded-md px-4 py-2 text-sm transition-colors ${
                            statusFilter === status.value
                                ? "bg-neutral-800 text-white"
                                : "text-neutral-400 hover:text-white"
                        }`}
                    >
                        {status.label}
                    </button>
                ))}

            </div>

            <select
                value={monitorFilter}
                onChange={(e) => setMonitorFilter(e.target.value)}
                aria-label="Filter by monitor"
                className="w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-violet-400 sm:w-auto"
            >
                <option value="ALL">All monitors</option>

                {monitors.map((monitor) => (
                    <option key={monitor.id} value={monitor.id}>
                        {monitor.name}
                    </option>
                ))}
            </select>

        </div>
    );
};

export default IncidentFilters;