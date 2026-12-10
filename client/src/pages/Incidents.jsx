import useIncidents from "../hooks/useIncidents";
import IncidentStats from "../components/incidents/IncidentsStats";
import IncidentsTable from "../components/incidents/IncidentsTable";
import IncidentFilters from "../components/incidents/IncidentFilters";
import { Loader2, ChevronLeft, ChevronRight } from "lucide-react";

const Incidents = () => {
    const {
        incidents,
        monitors,
        stats,
        loading,
        error,
        fetchInitialData,
        statusFilter,
        setStatusFilter,
        monitorFilter,
        setMonitorFilter,
        page,
        setPage,
        hasNextPage,
        incidentsLoading,
        incidentsError,
        retryIncidents
    } = useIncidents();

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="animate-spin text-violet-400" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
                <p className="text-red-400">{error}</p>

                <button onClick={fetchInitialData}>
                    Try again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {stats && <IncidentStats stats={stats} />}

            <IncidentFilters
                monitors={monitors}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                monitorFilter={monitorFilter}
                setMonitorFilter={setMonitorFilter}
            />

            {incidentsLoading ? (
                <div className="flex h-48 items-center justify-center">
                    <Loader2 className="animate-spin text-violet-400" />
                </div>
            ) : incidentsError ? (
                <div className="flex h-48 flex-col items-center justify-center gap-3">
                    <p className="text-sm text-red-400">
                        {incidentsError}
                    </p>

                    <button onClick={retryIncidents}>
                        Try again
                    </button>
                </div>
            ) : (
                <>
                    <IncidentsTable incidents={incidents} />

                    {(incidents.length > 0 || page > 1) && (
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-4">

                            <p className="text-sm text-neutral-400">
                                {incidents.length > 0
                                    ? `Showing ${(page - 1) * 20 + 1}–${(page - 1) * 20 + incidents.length} incidents`
                                    : "No incidents on this page"}
                            </p>

                            <div className="flex items-center gap-3">

                                <button
                                    onClick={() => setPage(prev => prev - 1)}
                                    disabled={page === 1}
                                    aria-label="Previous page"
                                    className="rounded-md border border-neutral-700 p-2 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronLeft size={16} />
                                </button>

                                <span className="text-sm">{page}</span>

                                <button
                                    onClick={() => setPage(prev => prev + 1)}
                                    disabled={!hasNextPage}
                                    aria-label="Next page"
                                    className="rounded-md border border-neutral-700 p-2 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronRight size={16} />
                                </button>

                            </div>
                        </div>
                    )}
                </>
            )}

        </div>
    );
};

export default Incidents;