import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api/authApi";
import useAuth from "../../hooks/useAuth";
 
const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const redirectByRole = (role) => {
    if (role === "ADMIN") return "/admin/dashboard";
    if (role === "SCRUM_MASTER") return "/scrum/dashboard";
    if (role === "DEVELOPER") return "/developer/dashboard";
    return "/login";
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
 
    try {
      const response = await loginUser(form);
      const data = response.data;
 
      login({
        token: data.token,
        email: data.email,
        role: data.role,
        firstLogin: data.firstLogin,
      });
 
      if (data.firstLogin) {
        navigate("/change-password");
      } else {
        navigate(redirectByRole(data.role));
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };
 
  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="card shadow">
        <div className="card-body">
          <h3 className="mb-4 text-center">Login</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <input className="form-control mb-3" name="email" placeholder="Email" onChange={handleChange} />
            <input className="form-control mb-3" name="password" type="password" placeholder="Password" onChange={handleChange} />
            <button className="btn btn-primary w-100">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
};
 
export default LoginPage;