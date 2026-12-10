import { useState, useEffect } from "react";
import { getIncidents } from "../services/incidentService";
import { getMonitors } from "../services/monitorService";
import { getDashboardSummary } from "../services/dashboardService";

const PAGE_SIZE = 20;

const useIncidents = () => {
    const [incidents, setIncidents] = useState([]);
    const [monitors, setMonitors] = useState([]);
    const [stats, setStats] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [statusFilter, setStatusFilter] = useState("ALL");
    const [monitorFilter, setMonitorFilter] = useState("ALL");

    const [page, setPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [incidentsLoading, setIncidentsLoading] = useState(true);
    const [incidentsError, setIncidentsError] = useState(null);
    const [retryKey, setRetryKey] = useState(0);

    const fetchInitialData = async () => {
        try {
            setLoading(true);
            setError(null);

            const [monitorsRes, summaryRes] = await Promise.all([
                getMonitors(),
                getDashboardSummary()
            ]);

            setMonitors(monitorsRes.data);
            setStats(summaryRes.data.incidents);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load incident statistics"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInitialData();
    }, []);

    useEffect(() => {
        let ignore = false;

        const fetchIncidents = async () => {
            try {
                setIncidentsLoading(true);
                setIncidentsError(null);

                const params = {
                    limit: PAGE_SIZE + 1,
                    offset: (page - 1) * PAGE_SIZE
                };

                if (statusFilter !== "ALL") {
                    params.status = statusFilter;
                }

                if (monitorFilter !== "ALL") {
                    params.monitor_id = monitorFilter;
                }

                const response = await getIncidents(params);

                if (ignore) return;

                setIncidents(response.data.slice(0, PAGE_SIZE));
                setHasNextPage(response.data.length > PAGE_SIZE);

            } catch (error) {
                if (!ignore) {
                    setIncidentsError(
                        error.response?.data?.message ||
                        "Failed to load incidents"
                    );
                }
            } finally {
                if (!ignore) setIncidentsLoading(false);
            }
        };

        fetchIncidents();

        return () => {
            ignore = true;
        };
    }, [statusFilter, monitorFilter, page, retryKey]);

    const handleStatusFilter = (value) => {
        setStatusFilter(value);
        setPage(1);
    };

    const handleMonitorFilter = (value) => {
        setMonitorFilter(value);
        setPage(1);
    };

    return {
        incidents,
        monitors,
        stats,
        loading,
        error,
        fetchInitialData,
        statusFilter,
        monitorFilter,
        setStatusFilter: handleStatusFilter,
        setMonitorFilter: handleMonitorFilter,
        page,
        setPage,
        hasNextPage,
        incidentsLoading,
        incidentsError,
        retryIncidents: () => setRetryKey((prev) => prev + 1)
    };
};

export default useIncidents;