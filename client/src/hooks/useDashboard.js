import { useState, useEffect } from "react";

import { getDashboardSummary, getUptimeTrend, getResponseTimeTrend } from "../services/dashboardService";

const useDashboard = () => {
    const [summary, setSummary] = useState(null);
    const [uptimeTrend, setUptimeTrend] = useState([]);
    const [responseTimeTrend, setResponseTimeTrend] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError(null);

            const [summaryRes, uptimeRes, responseTimeRes] =
                await Promise.all([
                    getDashboardSummary(),
                    getUptimeTrend(),
                    getResponseTimeTrend()
                ]);

            setSummary(summaryRes.data);
            setUptimeTrend(uptimeRes.data.points);
            setResponseTimeTrend(responseTimeRes.data.points);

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

    return { summary, uptimeTrend, responseTimeTrend, loading, error, fetchDashboard };
};

export default useDashboard;