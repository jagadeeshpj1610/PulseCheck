import { Activity, CircleCheck, CircleX, TriangleAlert } from "lucide-react";
const OverviewStats = ({ monitors, incidents }) => {

    const stats = [
        {
            label: "Total monitors",
            icon: Activity,
            value: monitors.total,
            description: `${monitors.active} active · ${monitors.paused} paused`,
            color: "text-neutral-100"
        },
        {
            label: "Operational",
            icon: CircleCheck,
            value: monitors.operational,
            description: "Healthy services",
            color: "text-green-400"
        },
        {
            label: "Down monitors",
            icon: CircleX,
            value: monitors.down,
            description: monitors.down > 0
                ? "Requires attention"
                : "No services down",
            color: monitors.down > 0
                ? "text-red-400"
                : "text-neutral-100"
        },
        {
            label: "Open incidents",
            icon: TriangleAlert,
            value: incidents.open,
            description: `${incidents.resolved} resolved`,
            color: "text-neutral-100"
        }
    ];

    return (
        <div className="grid grid-cols-2 gap-y-6 xl:grid-cols-4 xl:divide-x xl:divide-neutral-800">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="min-w-0 xl:px-6 xl:first:pl-0"
                >
                    <div className="flex items-center gap-2 text-sm text-neutral-400">
                        <stat.icon size={16} strokeWidth={1.8} className="shrink-0" />
                        <span>{stat.label}</span>
                    </div>

                    <h2 className={`mt-1 text-3xl font-semibold tracking-tight ${stat.color}`}>
                        {stat.value}
                    </h2>

                    <p className="mt-1 text-xs text-neutral-400">
                        {stat.description}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default OverviewStats;