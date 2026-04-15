import { createContext, useEffect, useState } from "react";
import { clearAuthData, getEmail, getFirstLogin, getRole, getToken, setAuthData } from "../utils/storage";
 
export const AuthContext = createContext();
 
export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    token: null,
    email: null,
    role: null,
    firstLogin: false,
    isAuthenticated: false,
  });

  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const token = getToken();
    const email = getEmail();
    const role = getRole();
    const firstLogin = getFirstLogin();
 
    if (token && role) {
      setAuth({
        token,
        email,
        role,
        firstLogin,
        isAuthenticated: true,
      });
    }
    setLoading(false);
  }, []);
 
  const login = (data) => {
    setAuthData(data);
    setAuth({
      ...data,
      isAuthenticated: true,
    });
  };
 
  const logout = () => {
    clearAuthData();
    setAuth({
      token: null,
      email: null,
      role: null,
      firstLogin: false,
      isAuthenticated: false,
    });
  };
 

 if (loading) {
    return <div>Loading...</div>;
  }


  return (
    <AuthContext.Provider value={{ auth, login, logout, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};