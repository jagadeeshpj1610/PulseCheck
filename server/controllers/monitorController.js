const { createMonitor, listMonitors, getMonitorById } = require('../services/monitorServices')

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
        console.log("list monitors failed", error.message);
        return res.status(500).json({ success: false, message: "something went wrong" })

    }
}

const getOneMonitor = async (req, res) => {
    try {
        const id = req.params.id
        const specificMonitor = await getMonitorById(id, req.user.id)
        if (!specificMonitor) {
            return res.status(404).json({success : false, message:"monitor not found"})
        }
        return res.status(200).json({success : true, data : specificMonitor})
    } catch (error) {
        console.log("get monitor failed:", error.message);
        return res.status(500).json({success:false, message : "get monitor failed"})
    }
}

module.exports = { create, list , getOneMonitor}