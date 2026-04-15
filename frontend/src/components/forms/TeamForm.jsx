import { useState } from "react";
 
const TeamForm = ({ scrumMasters, onSubmit, loading }) => {
  const [form, setForm] = useState({
    name: "",
    scrumMasterId: "",
  });
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: form.name,
      scrumMasterId: Number(form.scrumMasterId),
    });
 
    setForm({
      name: "",
      scrumMasterId: "",
    });
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Team Name</label>
        <input
          type="text"
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>
 
      <div className="mb-3">
        <label className="form-label">Scrum Master</label>
        <select
          className="form-select"
          name="scrumMasterId"
          value={form.scrumMasterId}
          onChange={handleChange}
          required
        >
          <option value="">Select Scrum Master</option>
          {scrumMasters.map((sm) => (
            <option key={sm.id} value={sm.id}>
              {sm.name} - {sm.email}
            </option>
          ))}
        </select>
      </div>
 
      <button className="btn btn-success" disabled={loading}>
        {loading ? "Creating..." : "Create Team"}
      </button>
    </form>
  );
};
 
export default TeamForm;