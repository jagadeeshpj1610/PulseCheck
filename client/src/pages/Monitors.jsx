import { useState, useEffect } from "react";
import { getMonitors } from "../services/monitorService";
import toast from "react-hot-toast";

const Monitors = () => {
    const [monitors, setMonitors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const fetchMonitors = async () => {
        setLoading(true)
        setError("")
        try {
            const response = await getMonitors()
            setMonitors(response.data)
        } catch (error) {
            const message = error.response?.data?.message || "Failed to fecth the monitors"
            setError(message)
            toast.error(message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMonitors()
    }, [])
    return (
        <pre className="text-sm whitespace-pre-wrap">
            {JSON.stringify(monitors, null, 2)}
        </pre>
    )
}

export default Monitors