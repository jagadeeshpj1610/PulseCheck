import {
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

const getUptimeColor = (uptime) => {
    if (uptime === null) return "#737373";
    if (uptime >= 99) return "#4ade80";
    if (uptime >= 80) return "#fbbf24";

    return "#f87171";
};

const UptimeChart = ({ uptime, trend }) => {

    const chartData = trend.map((point) => ({
        date: new Date(point.timestamp).toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                timeZone: "UTC"
            }
        ),
        uptime: point.uptime_percentage,
        totalChecks: point.total_checks
    }));

    return (
        <div className="min-w-0">

            <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-neutral-400">
                    Uptime
                </h2>

                <span className="text-xs text-neutral-500">
                    Last 7 days
                </span>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-neutral-100">
                    {uptime != null ? `${uptime}%` : "—"}
                </span>

                <span className="text-xs text-neutral-500">
                    Last 24 hours
                </span>
            </div>

            <div className="mt-4 h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>

                        <CartesianGrid
                            stroke="#303030"
                            strokeDasharray="3 3"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="date"
                            stroke="#a3a3a3"
                            fontSize={11}
                            axisLine={false}
                            tickLine={false}
                            tickMargin={10}
                        />

                        <YAxis
                            domain={[0, 100]}
                            ticks={[0, 25, 50, 75, 100]}
                            tickFormatter={(value) => `${value}%`}
                            stroke="#a3a3a3"
                            fontSize={11}
                            axisLine={false}
                            tickLine={false}
                            width={45}
                        />

                        <Tooltip
                            cursor={{ fill: "#ffffff08" }}
                            contentStyle={{
                                backgroundColor: "#191919",
                                border: "1px solid #303030",
                                borderRadius: "8px",
                                fontSize: "12px"
                            }}
                            labelStyle={{ color: "#fafafa" }}
                            formatter={(value) => [
                                `${value}%`,
                                "Uptime"
                            ]}
                        />

                        <Bar
                            dataKey="uptime"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={32}
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={index}
                                    fill={getUptimeColor(entry.uptime)}
                                />
                            ))}
                        </Bar>

                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
};

export default UptimeChart;