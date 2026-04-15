import { useEffect, useState } from "react";
import { createScrumTeam, getScrumMasters, getScrumTeams } from "../../api/scrumApi";
import TeamForm from "../../components/forms/TeamForm";
 
const ManageTeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [scrumMasters, setScrumMasters] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  useEffect(() => {
    loadData();
  }, []);
 
  const loadData = async () => {
    try {
      const [teamsResponse, scrumMastersResponse] = await Promise.all([
        getScrumTeams(),
        getScrumMasters(),
      ]);
 
      setTeams(teamsResponse.data);
      setScrumMasters(scrumMastersResponse.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load teams");
    }
  };
 
  const handleCreateTeam = async (payload) => {
    try {
      setLoading(true);
      setMessage("");
      setError("");
 
      await createScrumTeam(payload);
 
      setMessage("Team created successfully");
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create team");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Manage Teams</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Create Team</h5>
          <TeamForm
            scrumMasters={scrumMasters}
            onSubmit={handleCreateTeam}
            loading={loading}
          />
        </div>
      </div>
 
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Team List</h5>
 
          <div className="table-responsive">
            <table className="table table-bordered table-hover text-center">
              <thead className="table-dark">
                <tr>
                  {/* <th>ID</th> */}
                  <th>Team Name</th>
                  <th>Scrum Master Name</th>
                  <th>Scrum Master Email</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team) => (
                  <tr key={team.id}>
                    {/* <td>{team.id}</td> */}
                    <td>{team.name}</td>
                    <td>{team.scrumMaster?.name}</td>
                    <td>{team.scrumMaster?.email}</td>
                  </tr>
                ))}
                {teams.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No teams found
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
 
export default ManageTeamsPage;