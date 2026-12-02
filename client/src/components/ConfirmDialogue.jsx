import { Trash2, X } from "lucide-react"

const ConfirmDialogue = ({
    title,
    description,
    confirmText = "Delete",
    loadingText = "Deleting...",
    icon: Icon = Trash2,
    loading = false,
    onConfirm,
    onClose
}) => {
    return (
        <div
            onClick={(e) => {
                if (e.target === e.currentTarget && !loading) {
                    onClose()
                }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4"
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-title"
                aria-describedby="confirm-description"
                className="w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-xl border border-[#303030] bg-[#191919] p-4 sm:p-6 space-y-4 sm:space-y-5 shadow-2xl"
            >
                <div className="flex items-center justify-between">
                    <div className="rounded-lg bg-red-500/10 p-3 text-red-400">
                        <Icon size={22} />
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        aria-label="Close dialog"
                        className="p-2 rounded-lg text-neutral-400 hover:bg-[#303030] hover:text-white cursor-pointer disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-2">
                    <h2
                        id="confirm-title"
                        className="text-xl font-semibold"
                    >
                        {title}
                    </h2>

                    <p
                        id="confirm-description"
                        className="text-sm text-neutral-400 leading-relaxed wrap-anywhere"
                    >
                        {description}
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:flex sm:justify-end gap-3 pt-4 border-t border-[#303030]">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg border border-neutral-700 px-4 py-2.5 text-sm hover:bg-neutral-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? loadingText : confirmText}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmDialogue