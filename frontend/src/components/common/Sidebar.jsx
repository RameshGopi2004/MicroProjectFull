import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
 
const Sidebar = () => {
  const { auth } = useAuth();
 
  const linkClass = ({ isActive }) =>
    `d-block mb-2 px-3 py-2 rounded text-decoration-none ${
      isActive ? "bg-primary text-white" : "text-dark"
    }`;
 
  return (
    <div
      className="bg-light border-end p-3"
      style={{ minHeight: "100vh", width: "250px" }}
    >
      <h5 className="mb-4">Menu</h5>
 
      {auth.role === "ADMIN" && (
        <>
          <NavLink className={linkClass} to="/admin/dashboard">
            Dashboard
          </NavLink>
          <NavLink className={linkClass} to="/admin/users">
            Manage Users
          </NavLink>
        </>
      )}
 
      {auth.role === "SCRUM_MASTER" && (
        <>
          <NavLink className={linkClass} to="/scrum/dashboard">
            Dashboard
          </NavLink>
          <NavLink className={linkClass} to="/scrum/team-members">
            Team Members
          </NavLink>
          <NavLink className={linkClass} to="/scrum/backlogs">
            Backlogs
          </NavLink>
          <NavLink className={linkClass} to="/scrum/stories">
            User Stories
          </NavLink>
          <NavLink className={linkClass} to="/scrum/standups">
            Team Standups
          </NavLink>
          <NavLink className={linkClass} to="/scrum/teams">
            Manage Teams
          </NavLink>
        </>
      )}
 
      {auth.role === "DEVELOPER" && (
        <>
          <NavLink className={linkClass} to="/developer/dashboard">
            Dashboard
          </NavLink>
          <NavLink className={linkClass} to="/developer/stories">
            My Stories
          </NavLink>
          <NavLink className={linkClass} to="/developer/add-standup">
            Add Standup
          </NavLink>
          <NavLink className={linkClass} to="/developer/standups">
            My Standups
          </NavLink>
          {/* <NavLink to={"/developer/stories"}>
            My Stories v2
          </NavLink> */}
        </>
      )}
    </div>
  );
};
 
export default Sidebar;