
import {Request, Response, NextFunction} from 'express';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const validateMonitorId = (req: Request, res: Response, next: NextFunction):void => {
    const id = req.params.id as string;
    if (!uuidPattern.test(id)) {
        res.status(400).json({ success: false, message: "Invalid monitor ID" });
        return;
    }
    next();
}

export {validateMonitorId}