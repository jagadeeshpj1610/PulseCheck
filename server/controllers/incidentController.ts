import type { Request, Response } from "express";
import { getIncidentById, getIncidents } from "../services/incidentService";
import { getMonitorById } from "../services/monitorServices";
import type { IncidentStatus, IncidentQueryInput } from "../types/models";

const getIncidentsController = async (req: Request, res: Response): Promise<void> => {

    try {
        const userId = req.user!.id;

        const filters: IncidentQueryInput = {
            limit: Number(req.query.limit ?? 20),
            offset: Number(req.query.offset ?? 0)
        };

        if (req.query.status !== undefined) {
            filters.status = req.query.status as IncidentStatus;
        }

        if (req.query.monitor_id !== undefined) {
            filters.monitor_id = req.query.monitor_id as string;
        }

        const incidents = await getIncidents(userId, filters);

        res.status(200).json({
            success: true,
            data: incidents,
            pagination: {
                limit: filters.limit,
                offset: filters.offset,
                count: incidents.length
            }
        });

    } catch (error) {
        console.error("Failed to retrieve incidents:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve incidents"
        });
    }
}

const getIncidentByIdController = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const incidentId = req.params.id as string;

        const incident = await getIncidentById(incidentId, userId);

        if (!incident) {
            res.status(404).json({
                success: false,
                message: "Incident not found"
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: incident
        });

    } catch (error) {
        console.error("Failed to retrieve incident:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve incident"
        });
    }
};

const getMonitorIncidentsController = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const monitorId = req.params.id as string;

        const monitor = await getMonitorById(monitorId, userId);

        if (!monitor) {
            res.status(404).json({
                success: false,
                message: "Monitor not found"
            });
            return;
        }

        const filters: IncidentQueryInput = {
            monitor_id: monitorId,
            limit: Number(req.query.limit ?? 20),
            offset: Number(req.query.offset ?? 0)
        };

        if (req.query.status !== undefined) {
            filters.status = req.query.status as IncidentStatus;
        }

        const incidents = await getIncidents(userId, filters);

        res.status(200).json({
            success: true,
            data: incidents,
            pagination: {
                limit: filters.limit,
                offset: filters.offset,
                count: incidents.length
            }
        });

    } catch (error) {
        console.error("Failed to retrieve monitor incidents:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve monitor incidents"
        });
    }
};

export { getIncidentsController, getIncidentByIdController, getMonitorIncidentsController }