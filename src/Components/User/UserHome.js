import React, { useState } from "react";
import Header from "../Common/Header";
import UserSidebar from "./UserSidebar";
import Welcome from "./Welcome";
import Profile from "./Profile";
import UploadDocuments from "./UploadDouments";
import ViewDocuments from "./ViewDocuments";
import VehicleRegistration from "./VehicleRegistration";
import RegisteredVehicle from "./RegisteredVehicles";
import UserHelpAndSupport from "./UserHelpAndSupport";

export default function UserHome() {
  const [active, setActive] = useState("welcome");

  return (
    <>
      <Header />

      <div className="container-fluid">
        <div className="row">
          {/* LEFT SIDEBAR */}
          <div className="col-md-3 col-lg-2 bg-light vh-100 p-3">
            <UserSidebar setActive={setActive} />
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-md-9 col-lg-10 p-4">
            {active === "welcome" && <Welcome />}
            {active === "profile" && <Profile />}
            {active === "upload" && <UploadDocuments />}
            {active === "view-document" && <ViewDocuments />}
            {active === "registerVehicle" && <VehicleRegistration />}
            {active === "myVehicles" && <RegisteredVehicle />}
            {active === "qr" && <h3>View QR</h3>}
            {active === "fine" && <h3>View Fine</h3>}
            {active === "help" && <UserHelpAndSupport />}
          </div>
        </div>
      </div>
    </>
  );
}
