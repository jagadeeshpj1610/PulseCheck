import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout"
import { Eye, EyeOff } from "lucide-react"
import toast from "react-hot-toast"

const Register = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [err, setErr] = useState("")
    const [success, setSuccess] = useState("")
    const [submitting, setSubmitting] = useState(false)
    const [fieldErrors, setFieldErrors] = useState([])
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [validationStarted, setValidationStarted] = useState(false)

    const validation = (name, email, password, confirmPassword) => {
        const errors = []

        if (!name.trim()) {
            errors.push("Name is required")
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            errors.push("Enter a valid email address")
        }

        if (password.length < 8 || password.length > 72) {
            errors.push("Password must be between 8 and 72 characters")
        }

        if (!/[a-z]/.test(password) ||
            !/[A-Z]/.test(password) ||
            !/[0-9]/.test(password)) {
            errors.push("Password must include uppercase, lowercase and a number")
        }

        if (!confirmPassword) {
            errors.push("Confirm your password")
        } else if (password !== confirmPassword) {
            errors.push("Passwords do not match")
        }

        return errors
    }

    const handleNameChange = (e) => {
        const value = e.target.value
        setName(value)

        if (validationStarted) {
            setFieldErrors(validation(value, email, password, confirmPassword))
        }
    }

    const handleEmailChange = (e) => {
        const value = e.target.value
        setEmail(value)

        if (validationStarted) {
            setFieldErrors(validation(name, value, password, confirmPassword))
        }
    }

    const handlePasswordChange = (e) => {
        const value = e.target.value
        setPassword(value)

        if (validationStarted) {
            setFieldErrors(validation(name, email, value, confirmPassword))
        }
    }

    const handleConfirmPasswordChange = (e) => {
        const value = e.target.value
        setConfirmPassword(value)

        if (validationStarted) {
            setFieldErrors(validation(name, email, password, value))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setFieldErrors([])

        setValidationStarted(true)

        const errors = validation(name, email, password, confirmPassword)
        if (errors.length > 0) {
            setFieldErrors(errors)
            return
        }

        setSubmitting(true)
        try {
            await registerUser(name, email, password)

            toast.success("Account created. You can now sign in.")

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
            <div className="space-y-6">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold tracking-tight">
                        Create an account
                    </h1>
                    <p className="text-sm text-neutral-400">
                        Get started with PulseCheck.
                    </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">
                            Full name
                        </label>

                        <input
                            id="name"
                            type="text"
                            value={name}
                            placeholder="Enter your name"
                            autoComplete="name"
                            onChange={handleNameChange}
                            className="w-full rounded-lg border border-neutral-700 bg-[#191919] px-4 py-3 text-sm outline-none focus:border-violet-400 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            placeholder="you@example.com"
                            autoComplete="email"
                            onChange={handleEmailChange}
                            className="w-full rounded-lg border border-neutral-700 bg-[#191919] px-4 py-3 text-sm outline-none focus:border-violet-400 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                placeholder="Enter your password"
                                autoComplete="new-password"
                                onChange={handlePasswordChange}
                                className="w-full rounded-lg border border-neutral-700 bg-[#191919] px-4 py-3 pr-12 text-sm outline-none focus:border-violet-400 transition-colors"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="text-sm font-medium">
                            Confirm password
                        </label>

                        <div className="relative">
                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                placeholder="Confirm your password"
                                autoComplete="new-password"
                                onChange={handleConfirmPasswordChange}
                                className="w-full rounded-lg border border-neutral-700 bg-[#191919] px-4 py-3 pr-12 text-sm outline-none focus:border-violet-400 transition-colors"
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
                            >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitting ? "Creating account..." : "Create account"}
                    </button>
                </form>
                <p className="text-center text-sm text-neutral-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-medium text-violet-400 hover:text-violet-300 transition-colors"
                    >
                        Sign in
                    </Link>
                </p>
                {(err || fieldErrors.length > 0) && (
                    <div
                        role="alert"
                        className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                    >
                        {err && <p>{err}</p>}

                        {fieldErrors.length > 0 && (
                            <ul className="list-disc pl-4 space-y-1">
                                {fieldErrors.map((msg) => (
                                    <li key={msg}>{msg}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
                {success && (
                    <div
                        role="status"
                        className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400"
                    >
                        {success}
                    </div>
                )}
            </div>
        </AuthLayout>
    )
}

export default Register