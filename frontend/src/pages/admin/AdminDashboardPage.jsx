import { useEffect, useState } from "react";
import { getAdminDashboard, getUsers, getTeams } from "../../api/adminApi";
 
const AdminDashboardPage = () => {
  const [dashboard, setDashboard] = useState({});
  const [users, setUsers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState("");
 
  useEffect(() => {
    loadDashboard();
  }, []);
 
  const loadDashboard = async () => {
    try {
      const [dashboardRes, usersRes, teamsRes] = await Promise.all([
        getAdminDashboard(),
        getUsers(),
        getTeams(),
      ]);
 
      setDashboard(dashboardRes.data);
      setUsers(usersRes.data);
      setTeams(teamsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load admin dashboard");
    }
  };
 
  const scrumMasters = users.filter((user) => user.role === "SCRUM_MASTER");
  const developers = users.filter((user) => user.role === "DEVELOPER");
 
  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
 
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>Total Users</h5>
              <h3>{users.length}</h3>
            </div>
          </div>
        </div>
 
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>Scrum Masters</h5>
              <h3>{scrumMasters.length}</h3>
            </div>
          </div>
        </div>
 
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>Developers</h5>
              <h3>{developers.length}</h3>
            </div>
          </div>
        </div>
      </div>
 
      {/* <div className="row g-4"> */}
        {/* <div className="col-md-6"> */}
          {/* <div className="card shadow-sm"> */}
            {/* <div className="card-body"> */}
              {/* <h5>Teams</h5> */}
              {/* <h3>{teams.length}</h3> */}
              {/* <p className="text-muted mb-0">{dashboard.message}</p> */}
            {/* </div> */}
          {/* </div> */}
        {/* </div> */}
      {/* </div> */}
    </div>
  );
};
 
export default AdminDashboardPage;