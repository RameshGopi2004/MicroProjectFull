import axiosInstance from "./axiosInstance";
 
export const loginUser = (payload) => axiosInstance.post("/auth/login", payload);
export const changePassword = (payload) => axiosInstance.post("/auth/change-password", payload);
 