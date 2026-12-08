import type { Request, Response, NextFunction } from "express";

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const validateIncidentId = (req: Request, res: Response, next: NextFunction): void => {

    const { id } = req.params;

    if (typeof id !== "string" || !UUID_REGEX.test(id)) {
        res.status(400).json({
            success: false,
            message: "Invalid incident ID"
        });
        return;
    }

    next();
};

const validateIncidentQuery = (req: Request, res: Response, next: NextFunction): void => {

    const { status, monitor_id, limit = "20", offset = "0" } = req.query;

    if (status !== undefined && status !== "OPEN" && status !== "RESOLVED") {
        res.status(400).json({ success: false, message: "Status must be OPEN or RESOLVED" });
        return;
    }

    if (monitor_id !== undefined && (typeof monitor_id !== "string" || !UUID_REGEX.test(monitor_id))) {
        res.status(400).json({ success: false, message: "Invalid monitor ID" });
        return;
    }

    if (typeof limit !== "string" || !/^\d+$/.test(limit) || Number(limit) < 1 || Number(limit) > 100) {
        res.status(400).json({ success: false, message: "Limit must be an integer between 1 and 100" });
        return;
    }

    if (typeof offset !== "string" || !/^\d+$/.test(offset) || !Number.isSafeInteger(Number(offset))) {
        res.status(400).json({ success: false, message: "Offset must be a non-negative safe integer" });
        return;
    }

    next();
};

export { validateIncidentId, validateIncidentQuery };