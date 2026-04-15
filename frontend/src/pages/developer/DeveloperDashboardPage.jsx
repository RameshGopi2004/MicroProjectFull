import { useEffect, useState } from "react";
import { getDeveloperDashboard, getAssignedStories, getMyStandups } from "../../api/developerApi";
 
const DeveloperDashboardPage = () => {
  const [dashboard, setDashboard] = useState({});
  const [stories, setStories] = useState([]);
  const [standups, setStandups] = useState([]);
  const [error, setError] = useState("");
 
  useEffect(() => {
    loadDashboardData();
  }, []);
 
  const loadDashboardData = async () => {
    try {
      const [dashboardRes, storiesRes, standupsRes] = await Promise.all([
        getDeveloperDashboard(),
        getAssignedStories(),
        getMyStandups(),
      ]);
 
      setDashboard(dashboardRes.data);
      setStories(storiesRes.data);
      setStandups(standupsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load developer dashboard");
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Developer Dashboard</h2>
 
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>{dashboard.role || "DEVELOPER"}</h6>
              <h5>{dashboard.message}</h5>
            </div>
          </div>
        </div>
 
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Assigned Stories</h6>
              <h3>{stories.length}</h3>
            </div>
          </div>
        </div>
 
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>My Standups</h6>
              <h3>{standups.length}</h3>
            </div>
          </div>
        </div>
      </div>
 
      <div className="card shadow-sm mt-4">
        <div className="card-body">
          <h5>Quick Note</h5>
          <p className="mb-0">
            Use the sidebar to view assigned user stories and submit your daily standup updates.
          </p>
        </div>
      </div>
    </div>
  );
};
 
export default DeveloperDashboardPage;