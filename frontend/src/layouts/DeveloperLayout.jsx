import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import { Outlet } from "react-router-dom";
 
const DeveloperLayout = () => {
  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <div className="container-fluid p-4">
          <Outlet />
        </div>
      </div>
    </>
  );
};
 
export default DeveloperLayout;