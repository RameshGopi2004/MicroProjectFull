import { useState } from "react";
 
const RecordStandupForm = ({ teams, developers, onSubmit, loading }) => {
  const [form, setForm] = useState({
    developerId: "",
    teamId: "",
    yesterdayWork: "",
    todayPlan: "",
    blockers: "",
  });
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form.developerId, {
      teamId: Number(form.teamId),
      yesterdayWork: form.yesterdayWork,
      todayPlan: form.todayPlan,
      blockers: form.blockers,
    });
 
    setForm({
      developerId: "",
      teamId: "",
      yesterdayWork: "",
      todayPlan: "",
      blockers: "",
    });
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <select
        className="form-select mb-3"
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
 
      <select
        className="form-select mb-3"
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
 
      <textarea
        className="form-control mb-3"
        name="yesterdayWork"
        placeholder="What was done yesterday?"
        value={form.yesterdayWork}
        onChange={handleChange}
        required
      />
 
      <textarea
        className="form-control mb-3"
        name="todayPlan"
        placeholder="What will be done today?"
        value={form.todayPlan}
        onChange={handleChange}
        required
      />
 
      <textarea
        className="form-control mb-3"
        name="blockers"
        placeholder="Any blockers?"
        value={form.blockers}
        onChange={handleChange}
      />
 
      <button className="btn btn-warning" disabled={loading}>
        {loading ? "Saving..." : "Record Standup"}
      </button>
    </form>
  );
};
 
export default RecordStandupForm;