import { useEffect, useState } from "react";
import {
  getAssignedStories,
  updateAssignedStoryStatus,
} from "../../api/developerApi";
 
const MyAssignedStoriesPage = () => {
  const [stories, setStories] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
 
  useEffect(() => {
    loadStories();
  }, []);
 
  const loadStories = async () => {
    try {
      setError("");
      const response = await getAssignedStories();
      setStories(response.data || []);
    } catch (err) {
      console.error("Load stories error:", err);
      setError(err.response?.data?.message || "Failed to load assigned stories");
    }
  };
 
  const handleStatusChange = async (storyId, newStatus) => {
    try {
      setUpdatingId(storyId);
      setMessage("");
      setError("");
 
      const response = await updateAssignedStoryStatus(storyId, newStatus);
 
      setStories((prev) =>
        prev.map((story) =>
          story.id === storyId ? response.data : story
        )
      );
 
      setMessage("Story status updated successfully");
    } catch (err) {
      console.error("Update status error:", err);
      setError(err.response?.data?.message || "Failed to update story status");
    } finally {
      setUpdatingId(null);
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">My Assigned Stories</h2>
 
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Backlog</th>
                </tr>
              </thead>
              <tbody>
                {stories.map((story) => (
                  <tr key={story.id}>
                    <td>{story.title}</td>
                    <td>{story.description}</td>
                    <td style={{ minWidth: "180px" }}>
                      <select
                        className="form-select form-select-sm"
                        value={story.status}
                        onChange={(e) =>
                          handleStatusChange(story.id, e.target.value)
                        }
                        disabled={updatingId === story.id}
                      >
                        <option value="TODO">TODO</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="DONE">DONE</option>
                      </select>
                    </td>
                    <td>{story.sprintBacklog?.title}</td>
                  </tr>
                ))}
 
                {stories.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No assigned stories found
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
 
export default MyAssignedStoriesPage;