import axiosInstance from "./axiosInstance";
 
export const getScrumDashboard = () => axiosInstance.get("/scrum/dashboard");
 
export const getScrumTeams = () => axiosInstance.get("/scrum/teams");
 
export const getScrumDevelopers = () => axiosInstance.get("/scrum/developers");
 
export const addTeamMember = (payload) =>
  axiosInstance.post("/scrum/team-members", payload);
 
export const removeTeamMember = (teamId, developerId) =>
  axiosInstance.delete(`/scrum/teams/${teamId}/members/${developerId}`);
 
export const getTeamMembers = (teamId) =>
  axiosInstance.get(`/scrum/teams/${teamId}/members`);
 
export const createBacklog = (payload) =>
  axiosInstance.post("/scrum/backlogs", payload);
 
export const getAllBacklogs = () =>
  axiosInstance.get("/scrum/backlogs");
 
export const assignStory = (payload) =>
  axiosInstance.post("/scrum/stories", payload);
 
export const getAllStories = () =>
  axiosInstance.get("/scrum/stories");
 
export const getTeamStandups = (teamId) =>
  axiosInstance.get(`/scrum/teams/${teamId}/standups`);
 
export const recordDeveloperStandup = (developerId, payload) =>
  axiosInstance.post(`/scrum/developers/${developerId}/standups`, payload);
 
export const createScrumTeam = (payload) =>
  axiosInstance.post("/scrum/teams", payload);
 
export const getScrumMasters = () =>
  axiosInstance.get("/scrum/scrum-masters");

export const saveBlockerSolution = (standupId, blockerSolution) =>
  axiosInstance.put(`/scrum/standups/${standupId}/solution`, {
    blockerSolution,
  });