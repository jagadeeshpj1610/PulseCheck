import {  Loader2 } from "lucide-react";
import useDashboard from "../hooks/useDashboard";
import OverviewStats from "../components/dashboard/OveriewStats";
import UptimeChart from "../components/dashboard/UptimeChart";
import ResponseTimeChart from "../components/dashboard/ResponseTimeChart";
import MonitorHealth from "../components/dashboard/MonitorHealth";
import RecentIncidents from "../components/dashboard/RecentIncidents";

const Dashboard = () => {

    const { summary, uptimeTrend, responseTimeTrend, loading, error, fetchDashboard, recentIncidents } = useDashboard();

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
        <div className="space-y-4">

            <section>
                <section>
                    <OverviewStats
                        monitors={summary.monitors}
                        incidents={summary.incidents}
                    />
                </section>
            </section>

            <section className="grid grid-cols-1 gap-4 border-t border-neutral-800 pt-4 xl:grid-cols-2">

                <UptimeChart
                    uptime={summary.performance.uptime_percentage}
                    trend={uptimeTrend}
                />

                <ResponseTimeChart
                    responseTime={summary.performance.avg_response_time}
                    trend={responseTimeTrend}
                />

            </section>

            <section className="grid grid-cols-1 gap-4 border-t border-neutral-800 pt-4 xl:grid-cols-2">

                <MonitorHealth monitors={summary.monitors} />

                <RecentIncidents incidents={recentIncidents} />

            </section>

        </div>
    );
};

export default Dashboard;