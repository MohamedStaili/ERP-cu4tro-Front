import apiClient from "../client.js";
export const getAdminDashboard = async () => {
    const { data } = await apiClient.get("/api/admins/dashboard/");
    return data;
};
