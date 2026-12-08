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

export { validateIncidentId }