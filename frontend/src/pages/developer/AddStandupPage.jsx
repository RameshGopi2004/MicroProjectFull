import { useEffect, useState } from "react";
import StandupForm from "../../components/forms/StandupForm";
import { addDeveloperStandup, getDeveloperTeams } from "../../api/developerApi";
 
const AddStandupPage = () => {
  const [teams, setTeams] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  useEffect(() => {
    loadTeams();
  }, []);
 
  const loadTeams = async () => {
    try {
      setError("");
      const response = await getDeveloperTeams();
      console.log("Developer teams response:", response.data);
      setTeams(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Load teams error:", err);
      setError(err.response?.data?.message || "Failed to load teams");
      setTeams([]);
    }
  };
 
  const handleSubmitStandup = async (payload) => {
    try {
      setLoading(true);
      setMessage("");
      setError("");
 
      await addDeveloperStandup(payload);
      setMessage("Standup submitted successfully");
    } catch (err) {
      console.error("Submit standup error:", err);
      setError(err.response?.data?.message || "Failed to submit standup");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Add Daily Standup</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm">
        <div className="card-body">
          <StandupForm
            teams={teams}
            onSubmit={handleSubmitStandup}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};
 
export default AddStandupPage;