import { Plus, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useDashboard from "../hooks/useDashboard";

const Dashboard = () => {
    const navigate = useNavigate();

    const { summary, uptimeTrend, responseTimeTrend, loading, error, fetchDashboard } = useDashboard();

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-neutral-400" />
            </div>
        );
    }

    if (error || !summary) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
                <p className="text-sm text-neutral-400">
                    {error || "Dashboard data unavailable"}
                </p>

                <button
                    onClick={fetchDashboard}
                    className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
                >
                    Try again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Page heading */}
            <div className="flex items-center justify-between gap-4">
                <h1 className="text-2xl font-semibold text-neutral-100">
                    Overview
                </h1>

                <button
                    onClick={() => navigate("/monitors")}
                    className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200"
                >
                    <Plus size={16} />
                    Add monitor
                </button>
            </div>

            {/* Overview statistics */}
            <section>
                {/* OverviewStats */}
            </section>

            {/* Performance charts */}
            <section className="grid grid-cols-1 gap-6 border-t border-neutral-800 pt-6 xl:grid-cols-2">

                {/* UptimeChart */}

                {/* ResponseTimeChart */}

            </section>

            {/* Health and incidents */}
            <section className="grid grid-cols-1 gap-6 border-t border-neutral-800 pt-6 xl:grid-cols-2">

                {/* MonitorHealth */}

                {/* RecentIncidents */}

            </section>

        </div>
    );
};

export default Dashboard;