import { useState, useEffect } from "react";
import {
    getMonitorById,
    getMonitorChecks,
    getMonitorStats
} from "../services/monitorService";

const useMonitorDetails = (monitorId) => {
    const [monitor, setMonitor] = useState(null);
    const [checks, setChecks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState(null);
    const PAGE_SIZE = 20;

    const [page, setPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [checksLoading, setChecksLoading] = useState(false);
    const [checksError, setChecksError] = useState(null);
    const [latestCheck, setLatestCheck] = useState(null);
    const fetchMonitorDetails = async () => {
        try {
            setLoading(true);
            setError(null);

            const [monitorRes, checksRes, statsRes] = await Promise.all([
                getMonitorById(monitorId),
                getMonitorChecks(monitorId, {
                    limit: PAGE_SIZE + 1,
                    offset: 0
                }),
                getMonitorStats(monitorId)
            ]);
            setMonitor(monitorRes.data);
            setStats(statsRes.data);
            
            setChecks(checksRes.data.slice(0, PAGE_SIZE));
            setHasNextPage(checksRes.data.length > PAGE_SIZE);
            setLatestCheck(checksRes.data[0] ?? null);
            setPage(1);
            setChecksError(null);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load monitor details"
            );
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchMonitorDetails();
    }, [monitorId]);

    const fetchChecksPage = async (nextPage) => {
        if (nextPage < 1 || checksLoading) return;

        try {
            setChecksLoading(true);
            setChecksError(null);

            const response = await getMonitorChecks(monitorId, {
                limit: PAGE_SIZE + 1,
                offset: (nextPage - 1) * PAGE_SIZE
            });

            setChecks(response.data.slice(0, PAGE_SIZE));
            setHasNextPage(response.data.length > PAGE_SIZE);
            setPage(nextPage);

        } catch (error) {
            setChecksError(
                error.response?.data?.message ||
                "Failed to load checks"
            );
        } finally {
            setChecksLoading(false);
        }
    };

    return {
        monitor,
        checks,
        stats,
        loading,
        error,
        fetchMonitorDetails,
        page,
        hasNextPage,
        checksLoading,
        checksError,
        latestCheck,
        fetchChecksPage
    };
};

export default useMonitorDetails;

