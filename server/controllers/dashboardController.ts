import type { Request, Response } from "express";
import { getDashboardSummary } from "../services/dashboardService";

const getDashboardSummaryController = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const summary = await getDashboardSummary(userId);
        res.status(200).json({ success: true, data: summary });
    } catch (error) {
        console.error("Dashboard summary failed:", error);
        res.status(500).json({ success: false, message: "Failed to retrieve dashboard summary" });
    }
};

export { getDashboardSummaryController };