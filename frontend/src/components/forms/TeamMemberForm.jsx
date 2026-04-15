import { useState } from "react";
 
const TeamMemberForm = ({ teams, developers, onSubmit, loading }) => {
  const [form, setForm] = useState({
    teamId: "",
    developerId: "",
  });
 
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    onSubmit({
      teamId: Number(form.teamId),
      developerId: Number(form.developerId),
    });
 
    setForm({
      teamId: "",
      developerId: "",
    });
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Team</label>
        <select
          className="form-select"
          name="teamId"
          value={form.teamId}
          onChange={handleChange}
          required
        >
          <option value="">Select Team</option>
          {teams.map((team) => (
            <option key={team.id} value={team.id}>
              {team.name}
            </option>
          ))}
        </select>
      </div>
 
      <div className="mb-3">
        <label className="form-label">Developer</label>
        <select
          className="form-select"
          name="developerId"
          value={form.developerId}
          onChange={handleChange}
          required
        >
          <option value="">Select Developer</option>
          {developers.map((developer) => (
            <option key={developer.id} value={developer.id}>
              {developer.name} - {developer.email}
            </option>
          ))}
        </select>
      </div>
 
      <button className="btn btn-success" disabled={loading}>
        {loading ? "Adding..." : "Add Developer"}
      </button>
    </form>
  );
};
 
export default TeamMemberForm;