import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import useMonitorDetails from "../hooks/useMonitorDetails";
import MonitorDetailsHeader from "../components/monitors/MonitorDetailsHeader";
import MonitorConfiguration from "../components/monitors/MonitorConfiguration";
import MonitorPerformanceStats from "../components/monitors/MonitorPerformanceStats";
import RecentChecks from "../components/monitors/RecentChecks";

const MonitorDetails = () => {
    const { id } = useParams();

    const {
        monitor,
        checks,
        stats,
        loading,
        error,
        fetchMonitorDetails,
        page,
        hasNextPage,
        checksLoading,
        checksError,
        latestCheck,
        fetchChecksPage
    } = useMonitorDetails(id);

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="animate-spin text-violet-400" />
            </div>
        );
    }

    if (error || !monitor) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
                <p className="text-red-400">
                    {error || "Monitor details unavailable"}
                </p>

                <button onClick={fetchMonitorDetails}>
                    Try again
                </button>
            </div>
        );
    }
    return (
        <div className="space-y-6">
            <MonitorDetailsHeader
                monitor={monitor}
                latestCheck={latestCheck}
            />
            {stats && <MonitorPerformanceStats stats={stats} />}
            <MonitorConfiguration monitor={monitor} />
            <RecentChecks
                checks={checks}
                page={page}
                hasNextPage={hasNextPage}
                checksLoading={checksLoading}
                checksError={checksError}
                fetchChecksPage={fetchChecksPage}
            />
        </div>
    );
};

export default MonitorDetails;