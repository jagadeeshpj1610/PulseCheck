import { X } from "lucide-react";

const MonitorModal = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">

            <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border border-[#303030] bg-[#191919] shadow-2xl">

                <div className="flex items-start justify-between p-6 border-b border-[#303030]">
                    <div className="space-y-1">
                        <h2 className="text-xl font-semibold">
                            Add monitor
                        </h2>

                        <p className="text-sm text-neutral-400">
                            Configure an API endpoint to monitor.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="text-neutral-400 hover:text-white cursor-pointer"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="p-6">
                    {/* Form */}
                </div>

            </div>
        </div>
    )
}

export default MonitorModal