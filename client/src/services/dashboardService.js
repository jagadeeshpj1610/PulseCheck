import api from "./api";

const getDashboardSummary = async () => {
    const response = await api.get("/dashboard/summary");
    return response.data;
};

const getUptimeTrend = async () => {
    const response = await api.get("/dashboard/uptime");
    return response.data;
};

const getResponseTimeTrend = async () => {
    const response = await api.get("/dashboard/response-time");
    return response.data;
};

export { getDashboardSummary, getUptimeTrend, getResponseTimeTrend };