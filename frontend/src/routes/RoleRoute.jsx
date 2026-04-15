import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
 
const RoleRoute = ({ allowedRoles }) => {
  const { auth } = useAuth();
 
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
 
  return allowedRoles.includes(auth.role) ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
};
 
export default RoleRoute;