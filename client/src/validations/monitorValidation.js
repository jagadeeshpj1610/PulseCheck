const validateMonitor = (data) => {
    const errors = []

    const name = data.name.trim()
    const interval = Number(data.interval_seconds)
    const timeout = Number(data.timeout_seconds)
    const statusCode = Number(data.expected_status_code)

    if (!name || name.length > 100) {
        errors.push("Monitor name must contain 1–100 characters")
    }

    try {
        const url = new URL(data.url.trim())

        if (!["http:", "https:"].includes(url.protocol)) {
            errors.push("URL must use HTTP or HTTPS")
        }
    } catch {
        errors.push("Enter a valid endpoint URL")
    }

    if (!["GET", "HEAD", "PUT", "PATCH", "DELETE", "POST"].includes(data.method)) {
        errors.push("Select a valid HTTP method")
    }

    if (!Number.isInteger(interval) || interval <= 0) {
        errors.push("Check interval must be a positive integer")
    }

    if (!Number.isInteger(timeout) || timeout <= 0) {
        errors.push("Timeout must be a positive integer")
    }

    if (timeout >= interval) {
        errors.push("Timeout must be less than the check interval")
    }

    if (
        !Number.isInteger(statusCode) ||
        statusCode < 100 ||
        statusCode > 599
    ) {
        errors.push("Expected status code must be between 100 and 599")
    }

    return errors
}

export { validateMonitor }