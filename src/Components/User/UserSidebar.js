import React from "react";
import Footer from "../Common/Footer";

const UserSidebar = ({ setActive }) => {
  return (
    <>
      <div>
        <h4 className="text-center mb-4">User Panel</h4>

        <button
          className="btn btn-outline-primary w-100 mb-2"
          onClick={() => setActive("profile")}
        >
          Profile
        </button>

        <button
          className="btn btn-outline-primary w-100 mb-2"
          onClick={() => setActive("upload")}
        >
          Upload Documents
        </button>

        <button
          className="btn btn-outline-primary w-100 mb-2"
          onClick={() => setActive("view-document")}
        >
          View Documents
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

        <button
          className="btn btn-outline-primary w-100 mb-2"
          onClick={() => setActive("fine")}
        >
          View QR
        </button>

        <button
          className="btn btn-outline-primary w-100 mb-2"
          onClick={() => setActive("fine")}
        >
          View Fine
        </button>

        <button
          className="btn btn-outline-primary w-100 mb-2"
          onClick={() => setActive("help")}
        >
          Help / Support
        </button>

        <hr />

        <button
          className="btn btn-outline-danger w-100 mb-1"
          onClick={() => (window.location.href = "/")}
        >
          Logout
        </button>
      </div>
    </>
  );
};

export default UserSidebar;
