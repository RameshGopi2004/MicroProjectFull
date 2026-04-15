import { useEffect, useState } from "react";
import {
  getTeamStandups,
  saveBlockerSolution,
  getScrumTeams,
  getScrumDevelopers,
} from "../../api/scrumApi";
 
const TeamStandupsPage = () => {
  const [teams, setTeams] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [standups, setStandups] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [solutions, setSolutions] = useState({});
 
  useEffect(() => {
    loadInitialData();
  }, []);
 
  const loadInitialData = async () => {
    try {
      const [teamsRes, usersRes] = await Promise.all([
        getScrumTeams(),
        getScrumDevelopers(),
      ]);
 
      setTeams(teamsRes.data);
      setDevelopers(usersRes.data.filter((user) => user.role === "DEVELOPER"));
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Failed to load teams or developers");
    }
  };
 
  const loadStandups = async (teamId) => {
    try {
      const response = await getTeamStandups(teamId);
      setStandups(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load standups");
    }
  };
 
  const handleTeamChange = (e) => {
    const teamId = e.target.value;
    setSelectedTeamId(teamId);
 
    if (teamId) {
      loadStandups(teamId);
    } else {
      setStandups([]);
    }
  };
 
  const handleBlockerSolutions = async (standupId) => {
    const solutionText = solutions[standupId];

    console.log(solutionText)
 
    if (!solutionText?.trim()) {
      alert("Please enter a solution");
      return;
    }
 
    try {
      setMessage("");
      setError("");
 
      await saveBlockerSolution(standupId, solutionText);
 
      setMessage("Blocker solution saved successfully");
 
      if (selectedTeamId) {
        loadStandups(selectedTeamId);
      }
 
      setSolutions((prev) => ({
        ...prev,
        [standupId]: "",
      }));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save blocker solution");
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Team Standups</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-warning">{error}</div>}
 
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label">Select Team to View Standups</label>
            <select
              className="form-select"
              value={selectedTeamId}
              onChange={handleTeamChange}
            >
              <option value="">Select Team</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name}
                </option>
              ))}
            </select>
          </div>
 
          <div className="table-responsive">
            <table className="table table-bordered table-hover text-center">
              <thead className="table-dark">
                <tr>
                  {/* <th>ID</th> */}
                  <th>Date</th>
                  <th>Developer</th>
                  <th>Yesterday</th>
                  <th>Today</th>
                  <th>Blockers</th>
                  <th>Solutions</th>
                </tr>
              </thead>
              <tbody>
                {standups.map((standup) => (
                  <tr key={standup.id}>
                    {/* <td>{standup.id}</td> */}
                    <td>{standup.standupDate}</td>
                    <td>{standup.developer?.name}</td>
                    <td>{standup.yesterdayWork}</td>
                    <td>{standup.todayPlan}</td>
                    <td>{standup.blockers}</td>
 
                    {standup.blockerSolution == null ? (
                      <td className="d-flex flex-column gap-2">
                        <textarea
                          className="form-control"
                          value={solutions[standup.id] || ""}
                          onChange={(e) =>
                            setSolutions((prev) => ({
                              ...prev,
                              [standup.id]: e.target.value,
                            }))
                          }
                          placeholder="Enter blocker solution"
                        />
                        <button
                          onClick={() => handleBlockerSolutions(standup.id)}
                          className="btn btn-warning btn-sm"
                        >
                          Add
                        </button>
                      </td>
                    ) : (
                      <td>{standup.blockerSolution}</td>
                    )}
                  </tr>
                ))}
 
                {standups.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center">
                      No standups found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
 
          {developers.length > 0 && (
            <div className="mt-3">
              <small className="text-muted">
                Developers available: {developers.length}
              </small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
 
export default TeamStandupsPage;
 