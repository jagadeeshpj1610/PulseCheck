import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

const RecentChecks = ({
    checks = [],
    page,
    hasNextPage,
    checksLoading,
    checksError,
    fetchChecksPage
}) => {
    return (
        <section className="border-t border-neutral-800 pt-4">

            <h2 className="text-base font-medium">
                Recent checks
            </h2>

            {checks.length === 0 ? (
                <div className="flex h-40 items-center justify-center text-sm text-neutral-400">
                    No checks recorded yet.
                </div>
            ) : (
                <div className="mt-4 overflow-x-auto">

                    <table className="w-full whitespace-nowrap text-left text-sm">

                        <thead className="border-b border-neutral-800 text-neutral-400">
                            <tr>
                                <th className="px-3 py-3 font-medium">
                                    Status
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    HTTP code
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Response time
                                </th>
                                <th className="px-4 py-3">Failure reason</th>
                                <th className="px-3 py-3 font-medium">
                                    Checked at
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-neutral-800">

                            {checks.map((check) => (
                                <tr
                                    key={check.id}
                                    className="transition-colors hover:bg-neutral-900"
                                >
                                    <td className="px-3 py-3">
                                        <div className={`flex items-center gap-2 ${check.is_up
                                            ? "text-green-400"
                                            : "text-red-400"
                                            }`}>
                                            <span className="h-2 w-2 rounded-full bg-current" />

                                            {check.is_up ? "Up" : "Down"}
                                        </div>
                                    </td>

                                    <td className="px-3 py-3">
                                        {check.status_code ?? "—"}
                                    </td>

                                    <td className="px-3 py-3">
                                        {check.response_time != null
                                            ? `${check.response_time} ms`
                                            : "—"}
                                    </td>
                                    <td className="px-4 py-3 max-w-xs break-words text-neutral-400">
                                        {check.error_message || "—"}
                                    </td>

                                    <td className="px-3 py-3 text-neutral-400">
                                        {new Date(check.checked_at).toLocaleString()}
                                    </td>
                                </tr>
                            ))}

                        </tbody>
                    </table>

                </div>
            )}

            {checksError && (
                <p className="mt-3 text-sm text-red-400">
                    {checksError}
                </p>
            )}

            {(checks.length > 0 || page > 1) && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-4">

                    <p className="text-sm text-neutral-400">
                        {checks.length > 0
                            ? `Showing ${(page - 1) * 20 + 1}–${(page - 1) * 20 + checks.length} checks`
                            : "No checks on this page"}
                    </p>

                    <div className="flex items-center gap-3">

                        <button
                            onClick={() => fetchChecksPage(page - 1)}
                            disabled={page === 1 || checksLoading}
                            className="rounded-md border border-neutral-700 p-2 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Previous page"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        <span className="text-sm">
                            {checksLoading ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                page
                            )}
                        </span>

                        <button
                            onClick={() => fetchChecksPage(page + 1)}
                            disabled={!hasNextPage || checksLoading}
                            className="rounded-md border border-neutral-700 p-2 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Next page"
                        >
                            <ChevronRight size={16} />
                        </button>

                    </div>
                </div>
            )}

        </section>
    );
};

export default RecentChecks;