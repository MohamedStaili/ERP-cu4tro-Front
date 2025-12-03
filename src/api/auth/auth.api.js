import apiClient from "../client";

export const login = async (credentials) => {
    const { data } = await apiClient.post("/api/login/", credentials);
    return data;
};

export const logout = async () => {
    return apiClient.post("/api/logout/");
};

export const getMe = async () => {
    const response = await apiClient.get("/api/account/me/");
    //console.log(response.data);
    return response.data;
};


export const refreshToken = async () => {
    const { data } = await apiClient.post("/api/refresh/");
    return data; // new token
};
