import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../../api/authApi";
import useAuth from "../../hooks/useAuth";
 
const ChangePasswordPage = () => {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const redirectByRole = () => {
    if (auth.role === "ADMIN") return "/admin/dashboard";
    if (auth.role === "SCRUM_MASTER") return "/scrum/dashboard";
    if (auth.role === "DEVELOPER") return "/developer/dashboard";
    return "/login";
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
 
    try {
      const response = await changePassword(form);
      setMessage(response.data);
      setAuth((prev) => ({ ...prev, firstLogin: false }));
      navigate(redirectByRole());
    } catch (err) {
      setError(err.response?.data?.message || "Password change failed");
    }
  };
 
  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="card shadow">
        <div className="card-body">
          <h3 className="mb-4 text-center">Change Password</h3>
          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <input className="form-control mb-3" type="password" name="currentPassword" placeholder="Current Password" onChange={handleChange} />
            <input className="form-control mb-3" type="password" name="newPassword" placeholder="New Password" onChange={handleChange} />
            <button className="btn btn-success w-100">Update Password</button>
          </form>
        </div>
      </div>
    </div>
  );
};
 
export default ChangePasswordPage;