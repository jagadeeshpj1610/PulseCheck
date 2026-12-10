import api from "./api";

const getMonitors = async (params = {}) => {
    const response = await api.get("/monitors", { params });
    return response.data;
};

const getMonitorById = async(id) => {
    const response = await api.get(`/monitors/${id}`)
    return response.data
}

const deleteMonitor = async (id) => {
    const response = await api.delete(`/monitors/${id}`)
    return response.data
}

const toggleMonitorStatus = async(id, isActive) => {
    const response = await api.patch(`/monitors/${id}/status`, {is_active : isActive})
    return response.data
}

const createMonitor = async(monitorData) => {
    const response = await api.post('/monitors', monitorData)
    return response.data
}

const updateMonitor = async(id, monitorData) => {
    const response = await api.put(`/monitors/${id}`, monitorData)
    return response.data
}

export const getMonitorChecks = async (monitorId, params = {}) => {
    const response = await api.get(
        `/monitors/${monitorId}/checks`,
        { params }
    );

    return response.data;
};

export const getMonitorStats = async (monitorId) => {
    const response = await api.get(
        `/monitors/${monitorId}/stats`
    );

    return response.data;
};

export {getMonitors, getMonitorById, deleteMonitor, toggleMonitorStatus, createMonitor, updateMonitor}