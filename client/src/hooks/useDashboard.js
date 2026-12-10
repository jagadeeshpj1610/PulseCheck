import { useState, useEffect } from "react";
import { getIncidents } from "../services/incidentService";
import { getDashboardSummary, getUptimeTrend, getResponseTimeTrend } from "../services/dashboardService";

const useDashboard = () => {
    const [summary, setSummary] = useState(null);
    const [uptimeTrend, setUptimeTrend] = useState([]);
    const [responseTimeTrend, setResponseTimeTrend] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [recentIncidents, setRecentIncidents] = useState([]);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError(null);

            const [
                summaryRes,
                uptimeRes,
                responseTimeRes,
                incidentsRes
            ] = await Promise.all([
                getDashboardSummary(),
                getUptimeTrend(),
                getResponseTimeTrend(),
                getIncidents({ limit: 3, offset: 0 })
            ]);

            setSummary(summaryRes.data);
            setUptimeTrend(uptimeRes.data.points);
            setResponseTimeTrend(responseTimeRes.data.points);
            setRecentIncidents(incidentsRes.data);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load dashboard"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    return { summary, uptimeTrend, responseTimeTrend, loading, error, fetchDashboard, recentIncidents };
};

export default useDashboard;