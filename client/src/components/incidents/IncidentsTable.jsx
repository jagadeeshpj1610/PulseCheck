import { Link } from "react-router-dom";

const getDuration = (startedAt, resolvedAt) => {
    if (!resolvedAt) return "Ongoing";

    const seconds = Math.max(
        0,
        Math.floor(
            (new Date(resolvedAt) - new Date(startedAt)) / 1000
        )
    );

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${remainingSeconds}s`;

    return `${remainingSeconds}s`;
};

const IncidentsTable = ({ incidents = [] }) => {
    return (
        <section className="border-t border-neutral-800 pt-4">

            <h2 className="text-base font-medium">
                Incident history
            </h2>

            {incidents.length === 0 ? (
                <div className="flex h-40 items-center justify-center text-sm text-neutral-400">
                    No incidents found.
                </div>
            ) : (
                <div className="mt-4 overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead className="border-b border-neutral-800 text-neutral-400">
                            <tr>
                                {[
                                    "Monitor",
                                    "Status",
                                    "Failure reason",
                                    "Started at",
                                    "Duration"
                                ].map((heading) => (
                                    <th
                                        key={heading}
                                        className="whitespace-nowrap px-3 py-3 font-medium"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-neutral-800">
                            {incidents.map((incident) => (
                                <tr
                                    key={incident.id}
                                    className="transition-colors hover:bg-neutral-900"
                                >
                                    <td className="whitespace-nowrap px-3 py-4">
                                        <Link
                                            to={`/monitors/${incident.monitor_id}`}
                                            className="font-medium hover:text-violet-400"
                                        >
                                            {incident.monitor_name}
                                        </Link>
                                    </td>

                                    <td className="px-3 py-4">
                                        <div className={`flex items-center gap-2 ${incident.status === "OPEN"
                                                ? "text-red-400"
                                                : "text-green-400"
                                            }`}>
                                            <span className="h-2 w-2 shrink-0 rounded-full bg-current" />

                                            {incident.status === "OPEN"
                                                ? "Open"
                                                : "Resolved"}
                                        </div>
                                    </td>

                                    <td className="min-w-48 max-w-xs break-words px-3 py-4 text-neutral-400">
                                        {incident.error_message || "—"}
                                    </td>

                                    <td className="whitespace-nowrap px-3 py-4 text-neutral-400">
                                        {new Date(incident.started_at).toLocaleString()}
                                    </td>

                                    <td className="whitespace-nowrap px-3 py-4">
                                        {getDuration(
                                            incident.started_at,
                                            incident.resolved_at
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            )}
        </section>
    );
};

export default IncidentsTable;