import { useState } from "react";
 
const UserForm = ({ onSubmit, loading }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "SCRUM_MASTER",
  });
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      name: "",
      email: "",
      role: "SCRUM_MASTER",
    });
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Name</label>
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
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>
 
      <div className="mb-3">
        <label className="form-label">Role</label>
        <select
          className="form-select"
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="SCRUM_MASTER">Scrum Master</option>
          <option value="DEVELOPER">Developer</option>
        </select>
      </div>
 
      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Creating..." : "Create User"}
      </button>
    </form>
  );
};
 
export default UserForm;