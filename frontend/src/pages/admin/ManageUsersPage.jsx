import { useEffect, useState } from "react";
import { createUser, deleteUser, getUsers } from "../../api/adminApi";
import UserForm from "../../components/forms/UserForm";
 
const ManageUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  useEffect(() => {
    loadUsers();
  }, []);
 
  const loadUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch users");
    }
  };
 
  const handleCreateUser = async (payload) => {
    try {
      setLoading(true);
      setMessage("");
      setError("");
      await createUser(payload);
      setMessage("User created successfully and temporary password sent to email");
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create user");
    } finally {
      setLoading(false);
    }
  };
 
  const handleDeleteUser = async (id) => {
    try {
      setMessage("");
      setError("");
      await deleteUser(id);
      setMessage("User deleted successfully");
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user");
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Manage Users</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Add Scrum Master / Developer</h5>
          <UserForm onSubmit={handleCreateUser} loading={loading} />
        </div>
      </div>
 
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">User List</h5>
 
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>First Login</th>
                  <th>Enabled</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users
                .filter(user=>user.role!='ADMIN')
                .map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{String(user.firstLogin)}</td>
                    <td>{String(user.enabled)}</td>
                    <td>
                      {user.role !== "ADMIN" && (
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default ManageUsersPage;