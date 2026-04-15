import useAuth from "../../hooks/useAuth";
 
const Navbar = () => {
  const { auth, logout } = useAuth();
 
  const handleLogout = () => {
    logout();
  };
 
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <span className="navbar-brand">Scrum Tracker</span>
      <div className="ms-auto d-flex align-items-center gap-3 text-white">
        <span>{auth.email}</span>
        <span className="badge bg-primary">{auth.role}</span>
        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};
 
export default Navbar;