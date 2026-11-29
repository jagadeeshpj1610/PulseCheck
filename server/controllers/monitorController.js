const { createMonitor, listMonitors, getMonitorById, updateMonitor, deleteMonitor } = require('../services/monitorServices')

const create = async (req, res) => {
    try {
        const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = req.body

        const monitor = await createMonitor(req.user.id, {
            name, url, method, interval_seconds, timeout_seconds, expected_status_code
        })

        return res.status(201).json({ success: true, message: 'Monitor created', data: monitor })
    } catch (error) {
        console.error('Create monitor failed:', error.message)
        return res.status(500).json({ success: false, message: 'Something went wrong' })
    }
}

const list = async (req, res) => {
    try {
        const monitors = await listMonitors(req.user.id)
        return res.status(200).json({ success: true, data: monitors })
    } catch (error) {
        console.error("list monitors failed", error.message);
        return res.status(500).json({ success: false, message: "something went wrong" })

    }
}

const getOneMonitor = async (req, res) => {
    try {
        const id = req.params.id
        const specificMonitor = await getMonitorById(id, req.user.id)
        if (!specificMonitor) {
            return res.status(404).json({ success: false, message: "monitor not found" })
        }
        return res.status(200).json({ success: true, data: specificMonitor })
    } catch (error) {
        console.error("get monitor failed:", error.message);
        return res.status(500).json({ success: false, message: "get monitor failed" })
    }
}

const updateTheMonitor = async (req, res) => {
    try {
        console.log(req.body);
        
        const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = req.body || {}
        const monitor = await updateMonitor(req.user.id, req.params.id, { name, url, method, interval_seconds, timeout_seconds, expected_status_code })
        if (!monitor) {
            return res.status(404).json({message : "monitor not found"})
        }
        return res.status(200).json({success : true, message : "monitor updated", data : monitor})
    } catch (error) {
        console.error("monitor update is failed:", error.message)
        return res.status(500).json({success : false, message:"monitor update is failed"})
    }
}

const deleteTheMonitor = async(req, res) => {
    try {
        const deleted = await deleteMonitor(req.user.id, req.params.id)
        if (!deleted) {
            return res.status(404).json({success : false, message:"monitor not found"})
        }
        return res.status(200).json({success:true, message:"Monitor deleted successfully"})
    } catch (error) {
        console.error("monitor delete is failed:", error.message);
        return res.status(500).json({success:false, message:"monitor delete is failed"})
    }
}

module.exports = { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor }