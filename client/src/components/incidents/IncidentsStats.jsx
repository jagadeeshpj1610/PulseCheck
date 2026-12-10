import { TriangleAlert, CircleAlert, CircleCheck } from "lucide-react";

const IncidentStats = ({ stats }) => {
    const items = [
        {
            label: "Total incidents",
            value: stats.total,
            icon: TriangleAlert,
            color: "text-neutral-100"
        },
        {
            label: "Open incidents",
            value: stats.open,
            icon: CircleAlert,
            color: "text-red-400"
        },
        {
            label: "Resolved incidents",
            value: stats.resolved,
            icon: CircleCheck,
            color: "text-green-400"
        }
    ];

    return (
        <section className="grid grid-cols-2 gap-6 md:grid-cols-3">

            {items.map((item) => (
                <div key={item.label}>

                    <div className="flex items-center gap-2 text-sm text-neutral-400">
                        <item.icon size={16} />
                        {item.label}
                    </div>

                    <h2 className={`mt-2 text-3xl font-semibold ${item.color}`}>
                        {item.value.toLocaleString()}
                    </h2>

                </div>
            ))}

        </section>
    );
};

export default IncidentStats;