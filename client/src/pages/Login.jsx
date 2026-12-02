import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { Link, useNavigate } from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import { Eye, EyeOff } from "lucide-react"
import toast from "react-hot-toast"

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [submitting, setSubmitting] = useState(false)
    const [fieldErrors, setFieldErrors] = useState([])
    const [showPassword, setShowPassword] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const validation = (emailValue, passwordValue) => {
        const errors = []

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue.trim())) {
            errors.push("Enter a valid email address")
        }

        if (!passwordValue) {
            errors.push("Password is required")
        }

        return errors
    }

    const handleEmailChange = (e) => {
        const value = e.target.value
        setEmail(value)

        if (fieldErrors.length > 0) {
            setFieldErrors(validation(value, password))
        }
    }

    const handlePasswordChange = (e) => {
        const value = e.target.value
        setPassword(value)

        if (fieldErrors.length > 0) {
            setFieldErrors(validation(email, value))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setFieldErrors([])
        const errors = validation(email, password)
        if (errors.length > 0) {
            setFieldErrors(errors)
            return
        }
        setSubmitting(true)
        try {
            await login(email, password)

            toast.success("Logged in successfully")

            navigate("/dashboard", { replace: true })

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            )

            setFieldErrors(error.response?.data?.errors || [])

        } finally {
            setSubmitting(false)
        }
    }
    return (
        <AuthLayout>
            <div className="space-y-6 md:space-y-8">
                <div className="space-y-2">
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                        Welcome back
                    </h2>
                    <p className="text-sm text-neutral-400">
                        Sign in to your account.
                    </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-base md:text-sm font-medium">
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            placeholder="you@example.com"
                            onChange={handleEmailChange}
                            autoComplete="email"
                            className="w-full rounded-lg border border-neutral-700 bg-[#191919] px-4 py-3 text-base md:text-sm outline-none focus:border-violet-400 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-base md:text-sm font-medium">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                placeholder="Enter your password"
                                onChange={handlePasswordChange}
                                autoComplete="current-password"
                                className="w-full rounded-lg border border-neutral-700 bg-[#191919] px-4 py-3 pr-14 text-base md:text-sm outline-none focus:border-violet-400 transition-colors"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-1 top-1/2 -translate-y-1/2 p-3 rounded-lg text-neutral-400 hover:text-white cursor-pointer transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                    {fieldErrors.length > 0 && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                        >
                            <ul className="list-disc pl-4 space-y-1">
                                {fieldErrors.map((msg) => (
                                    <li key={msg}>{msg}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitting ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <p className="text-center text-sm text-neutral-400">
                    New here?{" "}
                    <Link
                        to="/register"
                        className="font-medium text-violet-400 hover:text-violet-300 transition-colors"
                    >
                        Create account
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}

export default Login