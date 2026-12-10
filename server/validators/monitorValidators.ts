
import { Request, Response, NextFunction } from 'express';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const validateMonitorId = (req: Request, res: Response, next: NextFunction): void => {
    const id = req.params.id as string;
    if (!uuidPattern.test(id)) {
        res.status(400).json({ success: false, message: "Invalid monitor ID" });
        return;
    }
    next();
}

const validateCreateMonitor = (req: Request, res: Response, next: NextFunction): void => {
    const { name, url, method, interval_seconds, timeout_seconds, expected_status_code, is_active } = req.body || {}
    const errors: string[] = [];
    if (typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 100) {
        errors.push('Name is required (max 100 characters)')
    }
    let validUrl = false
    if (typeof url === 'string' && url.length <= 2048) {
        try {
            const parsed = new URL(url)
            validUrl = parsed.protocol === 'http:' || parsed.protocol === 'https:'
        } catch {
            validUrl = false
        }
    }
    if (!validUrl) errors.push('URL must be a valid http or https address (max 2048 characters)')
    if (method !== undefined && !['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'].includes(method)) {
        errors.push('Method must be one of GET, POST, PUT, PATCH, DELETE, HEAD')
    }
    if (interval_seconds !== undefined && (!Number.isInteger(interval_seconds) || interval_seconds < 60)) {
        errors.push('Interval must be a whole number of at least 60 seconds')
    }
    if (timeout_seconds !== undefined && (!Number.isInteger(timeout_seconds) || timeout_seconds < 1 || timeout_seconds > 60)) {
        errors.push('Timeout must be a whole number from 1 to 60 seconds')
    }
    if (expected_status_code !== undefined && (!Number.isInteger(expected_status_code) || expected_status_code < 100 || expected_status_code > 599)) {
        errors.push('Expected status code must be a whole number from 100 to 599')
    }
    if (is_active !== undefined && typeof is_active !== 'boolean') {

        errors.push('is_active must be a boolean')
    }
    if (errors.length > 0) {
        res.status(400).json({ success: false, message: "Validation failed", errors });
        return;
    }
    next();
}


const validateUpdateMonitor = (req: Request, res: Response, next: NextFunction): void => {
    const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = req.body || {}
    const errors: string[] = [];
    if (name !== undefined && (typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 100)) {
        errors.push('Name must be a string (max 100 characters)')
    }
    let validUrl = true
    if (url !== undefined) {
        validUrl = false
        if (typeof url === 'string' && url.length <= 2048) {
            try {
                const parsed = new URL(url)
                validUrl = parsed.protocol === 'http:' || parsed.protocol === 'https:'
            } catch {
                validUrl = false
            }
        }
    }

    if (!validUrl) errors.push('URL must be a valid http or https address (max 2048 characters)')

    if (method !== undefined && !['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'].includes(method)) {
        errors.push('Method must be one of GET, POST, PUT, PATCH, DELETE, HEAD')
    }
    if (interval_seconds !== undefined && (!Number.isInteger(interval_seconds) || interval_seconds < 60)) {
        errors.push('Interval must be a whole number of at least 60 seconds')
    }
    if (timeout_seconds !== undefined && (!Number.isInteger(timeout_seconds) || timeout_seconds < 1 || timeout_seconds > 60)) {
        errors.push('Timeout must be a whole number from 1 to 60 seconds')
    }
    if (expected_status_code !== undefined && (!Number.isInteger(expected_status_code) || expected_status_code < 100 || expected_status_code > 599)) {
        errors.push('Expected status code must be a whole number from 100 to 599')
    }
    if (errors.length > 0) {
        res.status(400).json({ success: false, message: "Validation failed", errors });
        return;
    }
    next();
}

const validateCheckHistoryQuery = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    const rawLimit = req.query.limit ?? '20'
    const rawOffset = req.query.offset ?? '0'

    if (
        typeof rawLimit !== 'string' ||
        typeof rawOffset !== 'string' ||
        !/^\d+$/.test(rawLimit) ||
        !/^\d+$/.test(rawOffset)
    ) {
        res.status(400).json({
            success: false,
            message: 'Invalid pagination parameters'
        })
        return
    }

    const limit = Number(rawLimit)
    const offset = Number(rawOffset)

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        res.status(400).json({
            success: false,
            message: 'Limit must be an integer between 1 and 100'
        })
        return
    }

    if (!Number.isSafeInteger(offset) || offset < 0) {
        res.status(400).json({
            success: false,
            message: 'Offset must be a non-negative integer'
        })
        return
    }

    next()
}

const validateMonitorQuery = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const { limit, offset } = req.query;

    if (
        limit !== undefined &&
        (
            typeof limit !== "string" ||
            !/^\d+$/.test(limit) ||
            Number(limit) < 1 ||
            Number(limit) > 100
        )
    ) {
        res.status(400).json({
            success: false,
            message: "Limit must be an integer between 1 and 100"
        });
        return;
    }

    if (
        offset !== undefined &&
        (
            typeof offset !== "string" ||
            !/^\d+$/.test(offset) ||
            !Number.isSafeInteger(Number(offset))
        )
    ) {
        res.status(400).json({
            success: false,
            message: "Offset must be a non-negative integer"
        });
        return;
    }

    next();
};

export { validateMonitorId, validateCreateMonitor, validateUpdateMonitor, validateCheckHistoryQuery , validateMonitorQuery}