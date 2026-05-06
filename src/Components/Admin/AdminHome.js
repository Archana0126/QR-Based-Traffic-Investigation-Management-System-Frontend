import React, { useState } from "react";
import Header from "../Common/Header";
import AdminSidebar from "./AdminSidebar";
import UserDetails from "./UserDetails";

const AdminHome = () => {
  const [active, setActive] = useState("dashboard");

  return (
    <>
      <Header />

      <div className="container-fluid">
        <div className="row">
          {/* LEFT SIDEBAR */}
          <div className="col-md-3 col-lg-2 bg-white vh-100 p-3 border-end">
            <AdminSidebar setActive={setActive} />
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-md-9 col-lg-10 p-4">
            {active === "dashboard" && <h3>Admin Dashboard</h3>}
            {active === "users" && <UserDetails />}
            {active === "vehicles" && <h3>Manage Vehicles</h3>}
            {active === "reports" && <h3>Traffic Reports</h3>}
            {active === "assign" && <h3>Assign Officer</h3>}
            {active === "notifications" && <h3>Send Notifications</h3>}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminHome;
