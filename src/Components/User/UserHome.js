import React, { useState } from "react";
import Header from "../Common/Header";
import UserSidebar from "./UserSidebar";

export default function UserHome() {
  const [active, setActive] = useState("upload");

  return (
    <>
      <Header />

      <div className="container-fluid">
        <div className="row">

          {/* LEFT SIDEBAR */}
          <div className="col-md-3 col-lg-2 bg-light vh-100 p-3">
            {/* PASS setActive HERE */}
            <UserSidebar setActive={setActive} />
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-md-9 col-lg-10 p-4">
            {active === "upload" && <h3>Upload Documents</h3>}
            {active === "fine" && <h3>View Fine</h3>}
            {active === "registerVehicle" && <h3>Vehicle Registration</h3>}
            {active === "myVehicles" && <h3>Registered Vehicles</h3>}
          </div>

        </div>
      </div>
    </>
  );
}
