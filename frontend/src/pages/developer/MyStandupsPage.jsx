import { useEffect, useState } from "react";
import { getMyStandups } from "../../api/developerApi";
 
const MyStandupsPage = () => {
  const [standups, setStandups] = useState([]);
  const [error, setError] = useState("");
  console.log(standups)
 
  useEffect(() => {
    loadStandups();
  }, []);
 
  const loadStandups = async () => {
    try {
      const response = await getMyStandups();
      setStandups(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load standups");
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">My Standups</h2>
 
      {error && <div className="alert alert-danger">{error}</div>}
 
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Team</th>
                  <th>Yesterday Work</th>
                  <th>Today Plan</th>
                  <th>Blockers</th>
                  <th>Solutions</th>
                </tr>
              </thead>
              <tbody>
                {standups.map((standup) => (
                  <tr key={standup.id}>
                    <td>{standup.id}</td>
                    <td>{standup.standupDate}</td>
                    <td>{standup.team?.name}</td>
                    <td>{standup.yesterdayWork}</td>
                    <td>{standup.todayPlan}</td>
                    <td>{standup.blockers}</td>
                    <td>{standup.blockerSolution}</td>
                  </tr>
                ))}
                {standups.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No standups submitted yet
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
 
export default MyStandupsPage;