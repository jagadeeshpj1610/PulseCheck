// const { createMonitor, listMonitors, getMonitorById, updateMonitor, deleteMonitor } = require('../services/monitorServices')

// const create = async (req, res) => {
//     try {
//         const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = req.body

//         const monitor = await createMonitor(req.user.id, {
//             name, url, method, interval_seconds, timeout_seconds, expected_status_code
//         })

//         return res.status(201).json({ success: true, message: 'Monitor created', data: monitor })
//     } catch (error) {
//         console.error('Create monitor failed:', error.message)
//         return res.status(500).json({ success: false, message: 'Something went wrong' })
//     }
// }

// const list = async (req, res) => {
//     try {
//         const monitors = await listMonitors(req.user.id)
//         return res.status(200).json({ success: true, data: monitors })
//     } catch (error) {
//         console.error("list monitors failed", error.message);
//         return res.status(500).json({ success: false, message: "something went wrong" })

//     }
// }

// const getOneMonitor = async (req, res) => {
//     try {
//         const id = req.params.id
//         const specificMonitor = await getMonitorById(id, req.user.id)
//         if (!specificMonitor) {
//             return res.status(404).json({ success: false, message: "monitor not found" })
//         }
//         return res.status(200).json({ success: true, data: specificMonitor })
//     } catch (error) {
//         console.error("get monitor failed:", error.message);
//         return res.status(500).json({ success: false, message: "get monitor failed" })
//     }
// }

// const updateTheMonitor = async (req, res) => {
//     try {
//         const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = req.body || {}
//         const monitor = await updateMonitor(req.user.id, req.params.id, { name, url, method, interval_seconds, timeout_seconds, expected_status_code })
//         if (!monitor) {
//             return res.status(404).json({message : "monitor not found"})
//         }
//         return res.status(200).json({success : true, message : "monitor updated", data : monitor})
//     } catch (error) {
//         console.error("monitor update is failed:", error.message)
//         return res.status(500).json({success : false, message:"monitor update is failed"})
//     }
// }

// const deleteTheMonitor = async(req, res) => {
//     try {
//         const deleted = await deleteMonitor(req.user.id, req.params.id)
//         if (!deleted) {
//             return res.status(404).json({success : false, message:"monitor not found"})
//         }
//         return res.status(200).json({success:true, message:"Monitor deleted successfully"})
//     } catch (error) {
//         console.error("monitor delete is failed:", error.message);
//         return res.status(500).json({success:false, message:"monitor delete is failed"})
//     }
// }

// module.exports = { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor }

import { Request, Response } from 'express'
import { createMonitor, listMonitors, getMonitorById, updateMonitor, deleteMonitor, setMonitorStatus } from '../services/monitorServices'
import { getCheckHistory } from '../services/checkResultService'

const create = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, url, method, interval_seconds, timeout_seconds, expected_status_code, is_active } = req.body || {}

        const monitor = await createMonitor(req.user!.id, {
            name, url, method, interval_seconds, timeout_seconds, expected_status_code, is_active
        })

        res.status(201).json({ success: true, message: 'Monitor created', data: monitor })
    } catch (error) {
        const e = error as Error & { code?: string; constraint?: string; };

        if (e.code === '23505' && e.constraint === 'monitors_user_url_method_unique') {
            res.status(409).json({ success: false, message: 'A monitor with this URL and method already exists' });
            return;
        }
        console.error('Create monitor failed:', e.message);

        res.status(500).json({ success: false, message: 'Something went wrong' });
    }
}

const list = async (req: Request, res: Response): Promise<void> => {
    try {
        const monitors = await listMonitors(req.user!.id)
        res.status(200).json({ success: true, data: monitors })
    } catch (error) {
        const e = error as Error
        console.error("list monitors failed", e.message);
        res.status(500).json({ success: false, message: "something went wrong" })

    }
}

const getOneMonitor = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id as string
        const monitor = await getMonitorById(id, req.user!.id)
        if (!monitor) {
            res.status(404).json({ success: false, message: 'Monitor not found' })
            return
        }
        res.status(200).json({ success: true, data: monitor })
    } catch (error) {
        const e = error as Error
        console.error('Get monitor failed:', e.message)
        res.status(500).json({ success: false, message: 'Something went wrong' })
    }
}

const updateTheMonitor = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = req.body || {}
        const monitor = await updateMonitor(req.user.id, req.params.id as string, { name, url, method, interval_seconds, timeout_seconds, expected_status_code })
        if (!monitor) {
            res.status(404).json({ success: false, message: "monitor not found" })
            return
        }
        res.status(200).json({ success: true, message: "monitor updated", data: monitor })
    } catch (error) {
        const e = error as Error & { code?: string; constraint?: string; };
        if (e.code === '23505' && e.constraint === 'monitors_user_url_method_unique') {
            res.status(409).json({ success: false, message: 'A monitor with this URL and method already exists' });
            return;
        }
        console.error('Update monitor failed:', e.message);
        res.status(500).json({ success: false, message: 'Something went wrong' });
    }
}

const deleteTheMonitor = async (req: Request, res: Response): Promise<void> => {
    try {
        const deleted = await deleteMonitor(req.user.id, req.params.id as string)
        if (!deleted) {
            res.status(404).json({ success: false, message: "monitor not found" })
            return
        }
        res.status(200).json({ success: true, message: "Monitor deleted successfully" })
    } catch (error) {
        const e = error as Error
        console.error("monitor delete is failed:", e.message);
        res.status(500).json({ success: false, message: "monitor delete is failed" })
    }
}

const updateMonitorStatus = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id as string;
        const { is_active } = req.body || {}
        if (typeof is_active !== 'boolean') {
            res.status(400).json({ success: false, message: "is_active must be true or false" })
            return
        }
        const monitor = await setMonitorStatus(id, req.user!.id, is_active)
        if (!monitor) {
            res.status(404).json({ success: false, message: "Monitor not found" })
            return
        }
        res.status(200).json({ success: true, message: is_active ? "Monitor enabled" : "Monitor disabled", data: monitor })
    } catch (error) {
        const e = error as Error
        console.error("update monitor status failed:", e.message)
        res.status(500).json({ success: false, message: "Something went wrong" })
    }
}

const getCheckedHistory = async (req: Request, res: Response): Promise<void> => {
    const monitorId = req.params.id as string;
    const userId = req.user!.id;
    if (!userId) {
        res.status(401).json({ success: false, message: "Unauthorized" });
        return;
    }
    const monitor = await getMonitorById(monitorId, userId);
    if (!monitor) {
        res.status(404).json({ success: false, message: "Monitor not found" });
        return;
    }
    const limit = Number(req.query.limit ?? 20);
    const offset = Number(req.query.offset ?? 0)
    const results = await getCheckHistory(monitorId, userId, limit, offset)
    res.status(200).json({ success: true, data: results, pagination: { limit, offset, count: results.length } })
}

export { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor, updateMonitorStatus, getCheckedHistory }