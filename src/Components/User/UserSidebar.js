import React from "react";

export default function UserSidebar({ setActive }) {
  return (
    <div>
      <h5 className="mb-4 text-primary fw-bold">🚦 User Panel</h5>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("upload")}
      >
        Upload Documents
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("fine")}
      >
        View Fine
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("registerVehicle")}
      >
        Vehicle Registration
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setActive("myVehicles")}
      >
        Registered Vehicles
      </button>

      <hr />

      <button
        className="btn btn-outline-danger w-100"
        onClick={() => window.location.href = "/"}
      >
        Logout
      </button>
    </div>
  );
}
