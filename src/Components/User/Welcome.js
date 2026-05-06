import React from "react";
import Footer from "../Common/Footer";

const UserWelcome = () => {
  return (
    <>
    <div className="container mt-1">
      <div className="card shadow text-center p-5">
        <h1 className="mb-3">
          🚦 Welcome to Smart Traffic Investigation System
        </h1>

        <p className="lead">
          This platform allows you to report traffic incidents, track case
          updates, and receive timely notifications from authorities.
        </p>

        <hr />

        <ul className="list-unstyled mt-3">
          <li>📝 Report traffic incidents easily</li>
          <li>📍 Track investigation status</li>
          <li>🔔 Receive real-time notifications</li>
          <li>📄 View your submitted reports</li>
        </ul>

        <p className="mt-4 text-muted">
          👉 Use the sidebar menu to access system features
        </p>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default UserWelcome;
