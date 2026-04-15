import axiosInstance from "./axiosInstance";
 
export const getAdminDashboard = () => axiosInstance.get("/admin/dashboard");
export const getUsers = () => axiosInstance.get("/admin/users");

export const createUser = (payload) => axiosInstance.post("/admin/users", payload);
export const deleteUser = (id) => axiosInstance.delete(`/admin/users/${id}`);
export const getTeams = () => axiosInstance.get("/admin/teams");
export const createTeam = (payload) => axiosInstance.post("/admin/teams", payload);