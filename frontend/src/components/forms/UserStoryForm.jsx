import { useState } from "react";
 
const UserStoryForm = ({ developers, backlogs, onSubmit, loading }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "TODO",
    backlogId: "",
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
      ...form,
      backlogId: Number(form.backlogId),
      developerId: Number(form.developerId),
    });
 
    setForm({
      title: "",
      description: "",
      status: "TODO",
      backlogId: "",
      developerId: "",
    });
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <input
        className="form-control mb-3"
        name="title"
        placeholder="Story Title"
        value={form.title}
        onChange={handleChange}
        required
      />
 
      <textarea
        className="form-control mb-3"
        name="description"
        placeholder="Story Description"
        value={form.description}
        onChange={handleChange}
      />
 
      <select
        className="form-select mb-3"
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="TODO">TODO</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="DONE">DONE</option>
      </select>
 
      <select
        className="form-select mb-3"
        name="backlogId"
        value={form.backlogId}
        onChange={handleChange}
        required
      >
        <option value="">Select Backlog</option>
        {backlogs.map((backlog) => (
          <option key={backlog.id} value={backlog.id}>
            {backlog.title}
          </option>
        ))}
      </select>
 
      <select
        className="form-select mb-3"
        name="developerId"
        value={form.developerId}
        onChange={handleChange}
        required
      >
        <option value="">Assign Developer</option>
        {developers.map((developer) => (
          <option key={developer.id} value={developer.id}>
            {developer.name} - {developer.email}
          </option>
        ))}
      </select>
 
      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Assigning..." : "Assign Story"}
      </button>
    </form>
  );
};
 
export default UserStoryForm;