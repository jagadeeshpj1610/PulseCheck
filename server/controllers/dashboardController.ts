import type { Request, Response } from "express";
import { getDashboardSummary, getUptimeTrend, getResponseTimeTrend } from "../services/dashboardService";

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

const getUptimeTrendController = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const trend = await getUptimeTrend(userId)
        res.status(200).json({ success: true, data: trend })
    } catch (error) {
        console.error("Uptime trend Failed:", error);
        res.status(500).json({ success: false, message: "Failed to retrive the uptime trend" })
    }
}

const getResponseTimeTrendController = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const trend = await getResponseTimeTrend(userId);
        res.status(200).json({ success: true, data: trend });
    } catch (error) {
        console.error("Response time trend failed:", error);
        res.status(500).json({ success: false, message: "Failed to retrieve response time trend" });
    }
};

export { getDashboardSummaryController, getUptimeTrendController, getResponseTimeTrendController };