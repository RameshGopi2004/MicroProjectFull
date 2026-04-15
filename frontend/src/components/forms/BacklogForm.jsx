import { useState } from "react";
 
const BacklogForm = ({ teams, onSubmit, loading }) => {
  const [form, setForm] = useState({
    title: "",
    goal: "",
    startDate: "",
    endDate: "",
    status: "PLANNED",
    teamId: "",
  });
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      teamId: Number(form.teamId),
    });
    setForm({
      title: "",
      goal: "",
      startDate: "",
      endDate: "",
      status: "PLANNED",
      teamId: "",
    });
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <input
        className="form-control mb-3"
        name="title"
        placeholder="Backlog Title"
        value={form.title}
        onChange={handleChange}
        required
      />
 
      <textarea
        className="form-control mb-3"
        name="goal"
        placeholder="Goal"
        value={form.goal}
        onChange={handleChange}
      />
 
      <input
        className="form-control mb-3"
        type="date"
        name="startDate"
        value={form.startDate}
        onChange={handleChange}
      />
 
      <input
        className="form-control mb-3"
        type="date"
        name="endDate"
        value={form.endDate}
        onChange={handleChange}
      />
 
      <select
        className="form-select mb-3"
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="PLANNED">PLANNED</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="COMPLETED">COMPLETED</option>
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
 
      <button className="btn btn-success" disabled={loading}>
        {loading ? "Creating..." : "Create Backlog"}
      </button>
    </form>
  );
};
 
export default BacklogForm;