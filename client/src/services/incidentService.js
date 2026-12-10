import api from "./api";

const getIncidents = async (params = {}) => {
    const response = await api.get("/incidents", { params });
    return response.data;
};

export { getIncidents };