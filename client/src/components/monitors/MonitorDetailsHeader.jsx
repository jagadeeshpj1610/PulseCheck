import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const MonitorDetailsHeader = ({ monitor, latestCheck }) => {
    const getMonitorHealth = () => {
        if (!monitor.is_active) {
            return {
                label: "Paused",
                color: "text-neutral-400"
            };
        }

        if (!latestCheck) {
            return {
                label: "Pending",
                color: "text-amber-400"
            };
        }

        if (latestCheck.is_up) {
            return {
                label: "Operational",
                color: "text-green-400"
            };
        }

        return {
            label: "Down",
            color: "text-red-400"
        };
    };

    const health = getMonitorHealth();
    return (
        <div className="space-y-4">

            <Link
                to="/monitors"
                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
            >
                <ArrowLeft size={16} />
                Back to monitors
            </Link>

            <div className="min-w-0">

                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-2xl font-semibold tracking-tight break-all">
                        {monitor.name}
                    </h1>

                    <span className={`inline-flex items-center gap-2 rounded-full border border-neutral-800 px-3 py-1 text-xs font-medium ${health.color}`}>
                        <span className="h-2 w-2 rounded-full bg-current" />
                        {health.label}
                    </span>
                </div>

                <div className="mt-2 flex items-start gap-2">
                    <span className="shrink-0 rounded bg-neutral-800 px-2 py-1 text-xs font-medium">
                        {monitor.method}
                    </span>

                    <p className="text-sm text-neutral-400 break-all">
                        {monitor.url}
                    </p>
                </div>

            </div>

        </div>
    );
};

export default MonitorDetailsHeader;