import { useEffect, useState } from "react";
import { createBacklog } from "../../api/scrumApi";
// import { getTeams } from "../../api/adminApi";
import {
  getScrumTeams,
  getScrumDevelopers
} from "../../api/scrumApi";

import BacklogForm from "../../components/forms/BacklogForm";
// import { getScrumTeams } from "../../api/scrumApi";
 
const BacklogsPage = () => {
  const [teams, setTeams] = useState([]);
  const [createdBacklogs, setCreatedBacklogs] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  useEffect(() => {
    loadTeams();
  }, []);
 
  const loadTeams = async () => {
    try {
      const response = await getScrumTeams();
      setTeams(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load teams");
    }
  };
 
  const handleCreateBacklog = async (payload) => {
    try {
      setLoading(true);
      setMessage("");
      setError("");
      const response = await createBacklog(payload);
      setCreatedBacklogs((prev) => [response.data, ...prev]);
      setMessage("Sprint backlog created successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create backlog");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Sprint Backlogs</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Create Backlog</h5>
          <BacklogForm teams={teams} onSubmit={handleCreateBacklog} loading={loading} />
        </div>
      </div>
 
      <div className="card shadow-sm">
        <div className="card-body">
          <h5>Recently Created Backlogs</h5>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Goal</th>
                  <th>Status</th>
                  <th>Team</th>
                </tr>
              </thead>
              <tbody>
                {createdBacklogs.map((backlog) => (
                  <tr key={backlog.id}>
                    <td>{backlog.id}</td>
                    <td>{backlog.title}</td>
                    <td>{backlog.goal}</td>
                    <td>{backlog.status}</td>
                    <td>{backlog.team?.name}</td>
                  </tr>
                ))}
                {createdBacklogs.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No backlogs created yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default BacklogsPage;