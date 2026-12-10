import { Activity, Timer, ListChecks } from "lucide-react";

const MonitorPerformanceStats = ({ stats }) => {
    const {
        uptime_percentage,
        avg_response_time,
        total_checks,
        successful_checks,
        failed_checks
    } = stats;

    const getUptimeColor = (uptime) => {
        if (uptime === null) return "text-neutral-400";
        if (uptime >= 99) return "text-green-400";
        if (uptime >= 80) return "text-amber-400";
        return "text-red-400";
    };

    const performanceStats = [
        {
            label: "Uptime",
            value: uptime_percentage === null
                ? "—"
                : `${uptime_percentage}%`,
            icon: Activity,
            color: getUptimeColor(uptime_percentage),
            description: "Service availability"
        },
        {
            label: "Avg. response time",
            value: avg_response_time === null
                ? "—"
                : `${avg_response_time.toLocaleString()} ms`,
            icon: Timer,
            color: "text-neutral-100",
            description: "Measured requests"
        },
        {
            label: "Total checks",
            value: total_checks.toLocaleString(),
            icon: ListChecks,
            color: "text-neutral-100",
            description: "Monitoring requests"
        }
    ];

    const successPercentage = total_checks > 0
        ? (successful_checks / total_checks) * 100
        : 0;

    return (
        <section className="border-t border-neutral-800 pt-4">

            <div className="flex items-center justify-between">
                <h2 className="text-base font-medium">
                    Performance
                </h2>

                <span className="text-xs text-neutral-400">
                    Last 24 hours
                </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-6 md:grid-cols-3">

                {performanceStats.map((stat) => (
                    <div key={stat.label}>

                        <div className="flex items-center gap-2 text-sm text-neutral-400">
                            <stat.icon size={16} />
                            {stat.label}
                        </div>

                        <h3 className={`mt-1 text-3xl font-semibold ${stat.color}`}>
                            {stat.value}
                        </h3>

                        <p className="mt-1 text-xs text-neutral-400">
                            {stat.description}
                        </p>

                    </div>
                ))}

            </div>

            <div className="mt-6">

                <div className="flex items-center justify-between text-xs">

                    <span className="text-green-400">
                        {successful_checks.toLocaleString()} successful
                    </span>

                    <span className="text-red-400">
                        {failed_checks.toLocaleString()} failed
                    </span>

                </div>

                <div className={`mt-2 h-1.5 overflow-hidden rounded-full ${
                    total_checks > 0
                        ? "bg-red-400"
                        : "bg-neutral-800"
                }`}>

                    <div
                        className="h-full bg-green-400"
                        style={{ width: `${successPercentage}%` }}
                    />

                </div>

            </div>

        </section>
    );
};

export default MonitorPerformanceStats;