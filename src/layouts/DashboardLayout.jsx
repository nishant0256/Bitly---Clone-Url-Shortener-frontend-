import Navbar from "../components/common/Navbar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="p-6">

        <Outlet />

      </div>

    </div>
  );
};

export default DashboardLayout;