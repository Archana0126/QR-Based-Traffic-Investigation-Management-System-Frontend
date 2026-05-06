import React from "react";

const AdminSidebar = ({ setActive }) => {
  return (
    <div>
      <h4 className="text-center mb-4">Admin Panel</h4>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("dashboard")}
      >
        Dashboard
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("users")}
      >
        Users
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("vehicles")}
      >
        Vehicles
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("reports")}
      >
        Reports / Cases
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("assign")}
      >
        Assign Officer
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("notifications")}
      >
        Notifications
      </button>

      <hr />

      <button
        className="btn btn-danger w-100"
        onClick={() => (window.location.href = "/")}
      >
        Logout
      </button>
    </div>
  );
};

export default AdminSidebar;
