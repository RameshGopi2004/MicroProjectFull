import { useState } from "react";
 
const StandupForm = ({ teams, onSubmit, loading }) => {
  const [form, setForm] = useState({
    teamId: "",
    yesterdayWork: "",
    todayPlan: "",
    blockers: "",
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
      ...form,
      teamId: Number(form.teamId),
    });
 
    setForm({
      teamId: "",
      yesterdayWork: "",
      todayPlan: "",
      blockers: "",
    });
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <label className="form-label">Team</label>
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
        placeholder="What did you do yesterday?"
        value={form.yesterdayWork}
        onChange={handleChange}
        required
      />
 
      <textarea
        className="form-control mb-3"
        name="todayPlan"
        placeholder="What will you do today?"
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
 
      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Submitting..." : "Submit Standup"}
      </button>
    </form>
  );
};
 
export default StandupForm;