import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
 
import LoginPage from "../pages/auth/LoginPage";
import ChangePasswordPage from "../pages/auth/ChangePasswordPage";
import NotFoundPage from "../pages/NotFoundPage";
 
import AdminLayout from "../layouts/AdminLayout";
import ScrumLayout from "../layouts/ScrumLayout";
import DeveloperLayout from "../layouts/DeveloperLayout";
 
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import ManageUsersPage from "../pages/admin/ManageUsersPage";
 
import ScrumDashboardPage from "../pages/scrum/ScrumDashboardPage";
import TeamMembersPage from "../pages/scrum/TeamMembersPage";
import BacklogsPage from "../pages/scrum/BacklogsPage";
import UserStoriesPage from "../pages/scrum/UserStoriesPage";
import TeamStandupsPage from "../pages/scrum/TeamStandupsPage";
import ManageTeamsPage from "../pages/scrum/ManageTeamsPage";
 
import DeveloperDashboardPage from "../pages/developer/DeveloperDashboardPage";
import MyStoriesPage from "../pages/developer/MyStoriesPage";
import AddStandupPage from "../pages/developer/AddStandupPage";
import MyStandupsPage from "../pages/developer/MyStandupsPage";
import MyAssignedStoriesPage from "../pages/developer/MyAssignedStoriesPage";
 
const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
 
        <Route element={<ProtectedRoute />}>
          <Route path="/change-password" element={<ChangePasswordPage />} />
        </Route>
 
        <Route element={<ProtectedRoute />}>
          <Route element={<RoleRoute allowedRoles={["ADMIN"]} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="users" element={<ManageUsersPage />} />
            </Route>
          </Route>
        </Route>
 
        <Route element={<ProtectedRoute />}>
          <Route element={<RoleRoute allowedRoles={["SCRUM_MASTER"]} />}>
            <Route path="/scrum" element={<ScrumLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<ScrumDashboardPage />} />
              <Route path="team-members" element={<TeamMembersPage />} />
              <Route path="backlogs" element={<BacklogsPage />} />
              <Route path="stories" element={<UserStoriesPage />} />
              <Route path="standups" element={<TeamStandupsPage />} />
              <Route path="teams" element={<ManageTeamsPage />} />
            </Route>
          </Route>
        </Route>
 
        <Route element={<ProtectedRoute />}>
          <Route element={<RoleRoute allowedRoles={["DEVELOPER"]} />}>
            <Route path="/developer" element={<DeveloperLayout />}>
            <Route path="/developer/stories" element={<MyAssignedStoriesPage/>}/>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DeveloperDashboardPage />} />
              <Route path="stories" element={<MyStoriesPage />} />
              <Route path="add-standup" element={<AddStandupPage />} />
              <Route path="standups" element={<MyStandupsPage />} />
            </Route>
          </Route>
        </Route>
 
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
 
export default AppRouter;