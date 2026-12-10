import { Globe, Clock, Timer, CircleCheck } from "lucide-react";

const MonitorConfiguration = ({ monitor }) => {
    const configuration = [
        {
            label: "HTTP method",
            value: monitor.method,
            icon: Globe
        },
        {
            label: "Check interval",
            value: `${monitor.interval_seconds} seconds`,
            icon: Clock
        },
        {
            label: "Request timeout",
            value: `${monitor.timeout_seconds} seconds`,
            icon: Timer
        },
        {
            label: "Expected status code",
            value: monitor.expected_status_code,
            icon: CircleCheck
        }
    ];

    return (
        <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-base font-medium">
                Monitor configuration
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-6 xl:grid-cols-4">
                {configuration.map((item) => (
                    <div key={item.label} className="min-w-0">
                        <div className="flex items-center gap-2 text-sm text-neutral-400">
                            <item.icon size={16} className="shrink-0" />
                            <span>{item.label}</span>
                        </div>

                        <p className="mt-2 text-lg font-medium text-neutral-100">
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MonitorConfiguration;