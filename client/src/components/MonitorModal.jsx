import { X } from "lucide-react";
import { useState } from "react";
import { createMonitor, updateMonitor } from "../services/monitorService"
import toast from "react-hot-toast"
import { validateMonitor } from "../validations/monitorValidation"

const MonitorModal = ({ monitor, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        name: monitor?.name ?? "",
        url: monitor?.url ?? "",
        method: monitor?.method ?? "GET",
        interval_seconds: monitor?.interval_seconds ?? 60,
        timeout_seconds: monitor?.timeout_seconds ?? 10,
        expected_status_code: monitor?.expected_status_code ?? 200
    })
    const isEditMode = Boolean(monitor)
    const [submitting, setSubmitting] = useState(false)
    const [fieldErrors, setFieldErrors] = useState([])
    const [validationStarted, setValidationStarted] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        const updatedData = {
            ...formData,
            [name]: value
        }

        setFormData(updatedData)

        if (validationStarted) {
            setFieldErrors(validateMonitor(updatedData))
        }
    }
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (submitting) return

        setValidationStarted(true)

        const errors = validateMonitor(formData)

        setFieldErrors(errors)

        if (errors.length > 0) return

        const payload = {
            ...formData,
            name: formData.name.trim(),
            url: formData.url.trim(),
            interval_seconds: Number(formData.interval_seconds),
            timeout_seconds: Number(formData.timeout_seconds),
            expected_status_code: Number(formData.expected_status_code)
        }

        setSubmitting(true)

        try {
            if (isEditMode) {
                await updateMonitor(monitor.id, payload)
                toast.success("Monitor updated successfully")
            } else {
                await createMonitor(payload)
                toast.success("Monitor created successfully")
            }

            onClose()
            onSuccess()

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                (isEditMode
                    ? "Failed to update monitor"
                    : "Failed to create monitor")
            )
        } finally {
            setSubmitting(false)
        }
    }

    const inputClass = "w-full min-w-0 rounded-lg border border-neutral-700 bg-[#101010] px-3 sm:px-4 py-3 text-base md:text-sm outline-none focus:border-violet-400 transition-colors"

    const labelClass = "block text-sm font-medium text-neutral-300 mb-2"
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="monitor-modal-title"
                className="w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] overflow-y-auto rounded-xl border border-[#303030] bg-[#191919] shadow-2xl"
            >
                <div className="flex items-start justify-between gap-3 p-4 sm:p-6 border-b border-[#303030]">
                    <div className="space-y-1">
                        <h2
                            id="monitor-modal-title"
                            className="text-xl font-semibold"
                        >
                            {isEditMode ? "Edit monitor" : "Add monitor"}
                        </h2>

                        <p className="text-sm text-neutral-400">
                            {isEditMode
                                ? "Update your monitor configuration."
                                : "Configure an API endpoint to monitor."
                            }
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close modal"
                        className="shrink-0 p-2 rounded-lg text-neutral-400 hover:bg-[#303030] hover:text-white cursor-pointer disabled:opacity-50"
                    >
                        <X size={22} />
                    </button>
                </div>

                <form
                    className="p-4 sm:p-6 space-y-4 sm:space-y-5"
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <div>
                        <label htmlFor="name" className={labelClass}>
                            Monitor name
                        </label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Production API"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="url" className={labelClass}>
                            Endpoint URL
                        </label>

                        <input
                            id="url"
                            type="url"
                            name="url"
                            value={formData.url}
                            onChange={handleChange}
                            placeholder="https://api.example.com/health"
                            className={inputClass}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div>
                            <label htmlFor="method" className={labelClass}>
                                HTTP method
                            </label>

                            <select
                                id="method"
                                name="method"
                                value={formData.method}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="GET">GET</option>
                                <option value="HEAD">HEAD</option>
                                <option value="PUT">PUT</option>
                                <option value="POST">POST</option>
                                <option value="PATCH">PATCH</option>
                                <option value="DELETE">DELETE</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="expected_status_code" className={labelClass}>
                                Expected status code
                            </label>

                            <input
                                id="expected_status_code"
                                type="number"
                                name="expected_status_code"
                                value={formData.expected_status_code}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="interval_seconds" className={labelClass}>
                                Check interval (seconds)
                            </label>

                            <input
                                id="interval_seconds"
                                type="number"
                                name="interval_seconds"
                                value={formData.interval_seconds}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="timeout_seconds" className={labelClass}>
                                Timeout (seconds)
                            </label>

                            <input
                                id="timeout_seconds"
                                type="number"
                                name="timeout_seconds"
                                value={formData.timeout_seconds}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                    </div>


                    {fieldErrors.length > 0 && (
                        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
                            <ul className="list-disc pl-4 space-y-1 text-xs text-red-400">
                                {fieldErrors.map((error, index) => (
                                    <li key={index}>{error}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <div className="grid grid-cols-2 sm:flex sm:justify-end gap-3 pt-4 border-t border-[#303030]">                        <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        className="rounded-lg border border-neutral-700 px-4 py-2.5 text-sm hover:bg-neutral-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Cancel
                    </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-neutral-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {submitting
                                ? (isEditMode ? "Saving..." : "Creating...")
                                : (isEditMode ? "Save changes" : "Create monitor")
                            }
                        </button>

                    </div>

                </form>

            </div>
        </div>
    )
}

export default MonitorModal