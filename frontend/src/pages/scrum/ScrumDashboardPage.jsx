// src/pages/scrum/ScrumDashboardPage.jsx
import { useContext, useEffect, useState } from "react";
import {
  getScrumDashboard,
  getScrumTeams,
  getScrumDevelopers,
  getTeamMembers,
  getTeamStandups,
} from "../../api/scrumApi";
import { AuthContext } from "../../context/AuthContext";
 
const ScrumDashboardPage = () => {
  const { auth } = useContext(AuthContext);
 
  const [dashboard, setDashboard] = useState({ role: "", message: "" });
  const [teams, setTeams] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [membersCount, setMembersCount] = useState(0);
  const [standupsCount, setStandupsCount] = useState(0);
 
  const [loading, setLoading] = useState(true);
  const [mainError, setMainError] = useState("");
  const [statsError, setStatsError] = useState("");
 
  useEffect(() => {
    loadDashboard();
  }, []);
 
  const loadDashboard = async () => {
    try {
      setLoading(true);
      setMainError("");
      setStatsError("");
 
      // 1) Always load dashboard itself
      const dashboardRes = await getScrumDashboard();
      setDashboard({
        role: dashboardRes.data?.role || auth?.role || "SCRUM_MASTER",
        message:
          dashboardRes.data?.message ||
          "Scrum master dashboard loaded successfully",
      });
 
      // 2) Load teams (if this fails, show statsError but keep dashboard)
      try {
        const teamsRes = await getScrumTeams();
        const teamsData = teamsRes.data || [];
        setTeams(teamsData);
 
        if (teamsData.length > 0) {
          const firstTeamId = teamsData[0].id;
 
          try {
            const membersRes = await getTeamMembers(firstTeamId);
            setMembersCount((membersRes.data || []).length);
          } catch (err) {
            console.error("Members load error:", err);
            setMembersCount(0);
            setStatsError("Failed to load team members.");
          }
 
          try {
            const standupsRes = await getTeamStandups(firstTeamId);
            setStandupsCount((standupsRes.data || []).length);
          } catch (err) {
            console.error("Standups load error:", err);
            setStandupsCount(0);
            setStatsError((prev) =>
              prev
                ? prev + " Failed to load standups."
                : "Failed to load standups."
            );
          }
        } else {
          setMembersCount(0);
          setStandupsCount(0);
        }
      } catch (err) {
        console.error("Teams load error:", err);
        setTeams([]);
        setMembersCount(0);
        setStandupsCount(0);
        setStatsError("Failed to load teams.");
      }
 
      // 3) Load developers separately (again, only statsError on failure)
      try {
        const developersRes = await getScrumDevelopers();
        setDevelopers(developersRes.data || []);
      } catch (err) {
        console.error("Developers load error:", err);
        setDevelopers([]);
        setStatsError((prev) =>
          prev
            ? prev + " Failed to load developers."
            : "Failed to load developers."
        );
      }
    } catch (err) {
      console.error("Scrum dashboard main error:", err);
      setMainError(
        err?.response?.data?.message || "Failed to load scrum dashboard."
      );
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div>
      <h2 className="mb-4">Scrum Master Dashboard</h2>
 
      {loading && (
        <div className="alert alert-info">Loading scrum dashboard...</div>
      )}
 
      {!loading && mainError && (
        <div className="alert alert-danger">{mainError}</div>
      )}
 
      {!loading && !mainError && dashboard.message && (
        <div className="alert alert-success">{dashboard.message}</div>
      )}
 
      {!loading && statsError && (
        <div className="alert alert-warning">{statsError}</div>
      )}
 
      {!loading && !mainError && (
        <>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6>Role</h6>
                  <h5>{dashboard.role}</h5>
                </div>
              </div>
            </div>
 
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6>Total Teams</h6>
                  <h3>{teams.length}</h3>
                </div>
              </div>
            </div>
 
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6>Total Developers</h6>
                  <h3>{developers.length}</h3>
                </div>
              </div>
            </div>
 
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6>Standups in First Team</h6>
                  <h3>{standupsCount}</h3>
                </div>
              </div>
            </div>
          </div>
 
          <div className="card shadow-sm mt-4">
            <div className="card-body">
              <h5 className="mb-2">Quick Overview</h5>
              <p className="mb-1">
                Teams: <strong>{teams.length}</strong>
              </p>
              <p className="mb-1">
                Developers: <strong>{developers.length}</strong>
              </p>
              <p className="mb-1">
                Team members in first team: <strong>{membersCount}</strong>
              </p>
              <p className="mb-0">
                Standups in first team: <strong>{standupsCount}</strong>
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
 
export default ScrumDashboardPage;
 