export const getToken = () => localStorage.getItem("token");
export const getRole = () => localStorage.getItem("role");
export const getEmail = () => localStorage.getItem("email");
export const getFirstLogin = () => localStorage.getItem("firstLogin") === "true";
 
export const setAuthData = ({ token, email, role, firstLogin }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("email", email);
  localStorage.setItem("role", role);
  localStorage.setItem("firstLogin", firstLogin);
};
 
export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("email");
  localStorage.removeItem("role");
  localStorage.removeItem("firstLogin");
};