import axios from "axios";
import { API_BASE_URL } from "../utils/constants";
import { getToken, clearAuthData } from "../utils/storage";
 
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});
 
axiosInstance.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
 
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      clearAuthData();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
 
export default axiosInstance;