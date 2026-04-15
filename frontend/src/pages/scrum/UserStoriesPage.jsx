import { useEffect, useState } from "react";
import {
  assignStory,
  getScrumDevelopers,
  getAllBacklogs,
  getAllStories,
} from "../../api/scrumApi";
import UserStoryForm from "../../components/forms/UserStoryForm";
 
const UserStoriesPage = () => {
  const [developers, setDevelopers] = useState([]);
  const [backlogs, setBacklogs] = useState([]);
  const [stories, setStories] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  useEffect(() => {
    loadInitialData();
  }, []);
 
  const loadInitialData = async () => {
    setError("");
 
    // Load developers
    try {
      const developersRes = await getScrumDevelopers();
      // console.log("developersRes.data:", developersRes.data);
      setDevelopers(developersRes.data || []);
    } catch (err) {
      console.error("Developers load error:", err);
      setError((prev) =>
        prev ? prev + " Failed to load developers." : "Failed to load developers."
      );
    }
 
    // Load backlogs
    try {
      const backlogsRes = await getAllBacklogs();
      // console.log("backlogsRes.data:", backlogsRes.data);
      setBacklogs(backlogsRes.data || []);
    } catch (err) {
      console.error("Backlogs load error:", err);
      setError((prev) =>
        prev ? prev + " Failed to load backlogs." : "Failed to load backlogs."
      );
    }
 
    // Load stories
    try {
      const storiesRes = await getAllStories();
      // console.log("storiesRes.data:", storiesRes.data);
      setStories(storiesRes.data || []);
    } catch (err) {
      console.error("Stories load error:", err);
      setError((prev) =>
        prev ? prev + " Failed to load stories." : "Failed to load stories."
      );
    }
  };
 
  const handleAssignStory = async (payload) => {
    try {
      setLoading(true);
      setMessage("");
      setError("");
 
      const response = await assignStory(payload);
      // console.log("assignStory response:", response.data);
 
      setStories((prev) => [response.data, ...prev]);
      setMessage("User story assigned successfully");
    } catch (err) {
      console.error("Assign story error:", err);
      setError(err.response?.data?.message || "Failed to assign user story");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">User Stories</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="alert alert-info">
        Backlogs and assigned stories are loaded from the backend.
      </div>
 
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Assign User Story</h5>
          <UserStoryForm
            developers={developers}
            backlogs={backlogs}
            onSubmit={handleAssignStory}
            loading={loading}
          />
        </div>
      </div>
 
      <div className="card shadow-sm">
        <div className="card-body">
          <h5>Assigned Stories</h5>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Developer</th>
                  <th>Backlog</th>
                </tr>
              </thead>
              <tbody>
                {stories.map((story) => (
                  <tr key={story.id}>
                    <td>{story.title}</td>
                    <td>{story.status}</td>
                    <td>{story.developer?.name}</td>
                    <td>{story.sprintBacklog?.title}</td>
                  </tr>
                ))}
 
                {stories.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No stories assigned yet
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
 
export default UserStoriesPage;
 