import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const RecentIncidents = ({ incidents }) => {

    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric"
            }
        );
    };

    return (
        <div className="min-w-0">

            <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-neutral-400">
                    Recent incidents
                </h2>

                <Link
                    to="/incidents"
                    className="flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300"
                >
                    View all
                    <ArrowUpRight size={14} />
                </Link>
            </div>

            {incidents.length === 0 ? (
                <div className="flex h-48 items-center justify-center">
                    <p className="text-sm text-neutral-500">
                        No incidents recorded
                    </p>
                </div>
            ) : (
                <div className="mt-4">

                    <div className="grid grid-cols-[minmax(0,1fr)_90px_65px] gap-3 border-b border-neutral-800 pb-2 text-xs text-neutral-500">
                        <span>Monitor</span>
                        <span>Status</span>
                        <span>Started</span>
                    </div>

                    {incidents.map((incident) => (
                        <div
                            key={incident.id}
                            className="grid grid-cols-[minmax(0,1fr)_90px_65px] items-center gap-3 border-b border-neutral-800 py-3"
                        >
                            <span
                                title={incident.monitor_name}
                                className="truncate text-sm text-neutral-200"
                            >
                                {incident.monitor_name}
                            </span>

                            <span
                                className={`flex items-center gap-2 text-xs ${
                                    incident.status === "OPEN"
                                        ? "text-red-400"
                                        : "text-green-400"
                                }`}
                            >
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />

                                {incident.status === "OPEN"
                                    ? "Open"
                                    : "Resolved"}
                            </span>

                            <span className="text-xs text-neutral-400">
                                {formatDate(incident.started_at)}
                            </span>
                        </div>
                    ))}

                </div>
            )}
        </div>
    );
};

export default RecentIncidents;