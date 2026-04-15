import { useEffect, useState } from "react";
import { getAssignedStories } from "../../api/developerApi";
import MyAssignedStoriesPage from "./MyAssignedStoriesPage";
 
const MyStoriesPage = () => {
  const [stories, setStories] = useState([]);
  const [error, setError] = useState("");
 
  useEffect(() => {
    loadStories();
  }, []);
 
  const loadStories = async () => {
    try {
      const response = await getAssignedStories();
      setStories(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load assigned stories");
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">My Assigned Stories</h2>
 
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  {/* <th>ID</th> */}
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Backlog</th>
                </tr>
              </thead>
              <tbody>
                {stories.map((story) => (
                  <tr key={story.id}>
                    {/* <td>{story.id}</td> */}
                    <td>{story.title}</td>
                    <td>{story.description}</td>
                    <td>{story.status}</td>
                    <td>{story.sprintBacklog?.title}</td>
                  </tr>
                ))}
                {stories.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center">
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
 
export default MyStoriesPage;