import { useEffect, useState } from "react";
import {
  addTeamMember,
  removeTeamMember,
  getTeamMembers,
  getScrumTeams,
  getScrumDevelopers,
} from "../../api/scrumApi";
import TeamMemberForm from "../../components/forms/TeamMemberForm";
 
const TeamMembersPage = () => {
  const [teams, setTeams] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [teamMembers, setTeamMembers] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [removingKey, setRemovingKey] = useState("");
 
  useEffect(() => {
    loadInitialData();
  }, []);
 
  const loadInitialData = async () => {
    try {
      setError("");
      const [teamsRes, developersRes] = await Promise.all([
        getScrumTeams(),
        getScrumDevelopers(),
      ]);
      setTeams(teamsRes.data || []);
      setDevelopers(developersRes.data || []);
    } catch (err) {
      console.error("Initial load error:", err);
      setError(err.response?.data?.message || "Failed to load teams or developers");
    }
  };
 
  const loadMembers = async (teamId) => {
    try {
      setError("");
      const response = await getTeamMembers(teamId);
      setTeamMembers(response.data || []);
    } catch (err) {
      console.error("Load members error:", err);
      setError(err.response?.data?.message || "Failed to load team members");
    }
  };
 
  const handleAddMember = async (payload) => {
    try {
      setLoading(true);
      setMessage("");
      setError("");
 
      await addTeamMember({
        teamId: Number(payload.teamId),
        developerId: Number(payload.developerId),
      });
 
      setMessage("Developer added to team successfully");
      setSelectedTeamId(String(payload.teamId));
      await loadMembers(payload.teamId);
    } catch (err) {
      console.error("Add member error:", err);
      setError(err.response?.data?.message || "Failed to add developer to team");
    } finally {
      setLoading(false);
    }
  };
 
  const handleRemoveMember = async (teamId, developerId) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this developer from the team?"
    );
    if (!confirmed) return;
 
    const key = `${teamId}-${developerId}`;
 
    try {
      setRemovingKey(key);
      setMessage("");
      setError("");
 
      await removeTeamMember(teamId, developerId);
 
      setMessage("Developer removed from team successfully");
 
      if (selectedTeamId) {
        await loadMembers(selectedTeamId);
      }
    } catch (err) {
      console.error("Remove member error:", err);
      setError(err.response?.data?.message || "Failed to remove developer from team");
    } finally {
      setRemovingKey("");
    }
  };
 
  const handleTeamChange = async (e) => {
    const teamId = e.target.value;
    setSelectedTeamId(teamId);
    setMessage("");
    setError("");
 
    if (teamId) {
      await loadMembers(teamId);
    } else {
      setTeamMembers([]);
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Team Members</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Add Developer to Team</h5>
          <TeamMemberForm
            teams={teams}
            developers={developers}
            onSubmit={handleAddMember}
            loading={loading}
          />
        </div>
      </div>
 
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label">Select Team to View Members</label>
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
                  <th>Team Name</th>
                  <th>Developer Name</th>
                  <th>Developer Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {teamMembers.map((member, index) => {
                  const teamId = member.team?.id;
                  const developerId = member.developer?.id;
                  const rowKey = member.id || `${teamId}-${developerId}-${index}`;
                  const removeKey = `${teamId}-${developerId}`;
 
                  return (
                    <tr key={rowKey}>
                      <td>{member.team?.name}</td>
                      <td>{member.developer?.name}</td>
                      <td>{member.developer?.email}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemoveMember(teamId, developerId)}
                          disabled={removingKey === removeKey}
                        >
                          {removingKey === removeKey ? "Removing..." : "Remove"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
 
                {teamMembers.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No team members found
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
 
export default TeamMembersPage;