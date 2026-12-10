import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip
} from "recharts";

const MonitorHealth = ({ monitors }) => {

    const healthData = [
        {
            name: "Operational",
            value: monitors.operational,
            color: "#4ade80"
        },
        {
            name: "Down",
            value: monitors.down,
            color: "#f87171"
        },
        {
            name: "Paused",
            value: monitors.paused,
            color: "#737373"
        },
        {
            name: "Pending",
            value: monitors.pending,
            color: "#fbbf24"
        }
    ];

    const chartData = healthData.filter(
        (item) => item.value > 0
    );

    return (
        <div className="min-w-0">

            <h2 className="text-sm font-medium text-neutral-400">
                Monitor health
            </h2>

            <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">

               <div className="relative h-40 w-40 shrink-0">
                    {monitors.total > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="72%"
                                    outerRadius="95%"
                                    paddingAngle={chartData.length > 1 ? 4 : 0}
                                    stroke="none"
                                    cornerRadius={4}
                                >
                                    {chartData.map((item) => (
                                        <Cell
                                            key={item.name}
                                            fill={item.color}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#191919",
                                        border: "1px solid #303030",
                                        borderRadius: "8px",
                                        fontSize: "12px"
                                    }}
                                    itemStyle={{ color: "#fafafa" }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="absolute inset-2 rounded-full border-[18px] border-neutral-800" />
                    )}

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-semibold text-neutral-100">
                            {monitors.total}
                        </span>

                        <span className="mt-1 text-xs text-neutral-500">
                            Total monitors
                        </span>
                    </div>

                </div>

                <div className="w-full max-w-64 flex-1 space-y-3">
                    {healthData.map((item) => (
                        <div
                            key={item.name}
                            className="flex items-center gap-3"
                        >
                            <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />

                            <span className="text-sm text-neutral-400">
                                {item.name}
                            </span>

                            <span className="ml-auto text-sm font-medium text-neutral-100">
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default MonitorHealth;