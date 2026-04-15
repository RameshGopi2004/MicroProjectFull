import axiosInstance from "./axiosInstance"
 
export const getDeveloperDashboard = () =>axiosInstance.get("/developer/dashboard")
export const getAssignedStories = () =>axiosInstance.get("/developer/stories")
export const addDeveloperStandup = (payload) =>axiosInstance.post("/developer/standups", payload)
export const getMyStandups = () =>axiosInstance.get("/developer/standups") 
export const getDeveloperTeams = () =>axiosInstance.get("/developer/teams")
export const updateAssignedStoryStatus = (storyId,status)=>axiosInstance.put(`/developer/stories/${storyId}/status`,{status})