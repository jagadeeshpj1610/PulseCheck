import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

const ResponseTimeChart = ({ responseTime, trend }) => {

    const chartData = trend.map((point) => ({
        date: new Date(point.timestamp).toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                timeZone: "UTC"
            }
        ),
        responseTime: point.avg_response_time,
        totalChecks: point.total_checks
    }));

    return (
        <div className="min-w-0">

            <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-neutral-400">
                    Response time
                </h2>

                <div
                    className="flex items-center gap-2 text-xs text-neutral-500"
                    title="Dashed lines connect available measurements. Missing days have no recorded checks."
                >
                    <span className="w-4 border-t-2 border-dashed border-violet-400" />
                    <span>Last 7 days</span>
                </div>
            </div>
            <div className="mt-3 flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-neutral-100">
                    {responseTime != null
                        ? `${responseTime.toLocaleString()} ms`
                        : "—"}
                </span>

                <span className="text-xs text-neutral-500">
                    Last 24 hours
                </span>
            </div>

            <div className="mt-4 h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>

                        <defs>
                            <linearGradient
                                id="responseTimeGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#a78bfa"
                                    stopOpacity={0.35}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#a78bfa"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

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
                            domain={[0, "auto"]}
                            tickFormatter={(value) => `${value} ms`}
                            stroke="#a3a3a3"
                            fontSize={11}
                            axisLine={false}
                            tickLine={false}
                            width={65}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#191919",
                                border: "1px solid #303030",
                                borderRadius: "8px",
                                fontSize: "12px"
                            }}
                            labelStyle={{ color: "#fafafa" }}
                            formatter={(value) => [
                                `${value} ms`,
                                "Avg response time"
                            ]}
                        />

                        <Area
                            type="linear"
                            dataKey="responseTime"
                            stroke="#a78bfa"
                            strokeWidth={2}
                            fill="url(#responseTimeGradient)"
                            connectNulls={true}
                            strokeDasharray="5 4"
                            dot={{
                                r: 3,
                                fill: "#a78bfa",
                                strokeWidth: 0
                            }}
                            activeDot={{ r: 5 }}
                        />

                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ResponseTimeChart;