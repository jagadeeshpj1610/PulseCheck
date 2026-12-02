import { Activity } from "lucide-react";

const AuthLayout = ({ children }) => {
    return (
        <div className="min-h-dvh flex bg-[#101010] text-white">

            <div className="hidden md:flex flex-1 p-4">
                <div className="relative flex flex-col w-full rounded-2xl border border-[#303030] bg-[#171717] overflow-hidden">

                    <div
                        className="absolute inset-0 opacity-40"
                        style={{
                            backgroundImage:
                                "linear-gradient(#303030 1px, transparent 1px), linear-gradient(90deg, #303030 1px, transparent 1px)",
                            backgroundSize: "40px 40px",
                        }}
                    />

                    <div className="relative flex items-center gap-3 p-8">
                        <Activity className="w-8 h-8 text-violet-400" />
                        <h1 className="text-2xl font-semibold">
                            PulseCheck
                        </h1>
                    </div>

                    <div className="relative flex flex-1 flex-col items-center justify-center gap-8 px-8">

                        <svg
                            viewBox="0 0 400 160"
                            className="w-full max-w-md text-violet-400"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M0 80 H90 L115 50 L140 110 L175 10 L210 150 L240 80 H400"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>

                        <h2 className="text-3xl font-semibold tracking-tight text-center">
                            Stay ahead of downtime.
                        </h2>

                    </div>
                </div>
            </div>

            <div className="flex flex-1 min-w-0 items-center justify-center px-5 py-8 sm:p-8 md:p-12">

                <div className="w-full max-w-sm">

                    <div className="flex md:hidden items-center justify-center gap-2 mb-10">
                        <Activity className="w-7 h-7 text-violet-400" />

                        <span className="text-xl font-semibold tracking-tight">
                            PulseCheck
                        </span>
                    </div>

                    {children}

                </div>

            </div>

        </div>
    );
};

export default AuthLayout;