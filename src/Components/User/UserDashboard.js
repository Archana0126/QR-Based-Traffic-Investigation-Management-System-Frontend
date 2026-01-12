import React from "react";
import Header from "../Common/Header";
import UserSidebar from "./UserSidebar";

export default function UserDashBoard() {
  return (
    <>
      <Header />

      <div className="container-fluid">
        <div className="row">

          <div className="col-md-3 col-lg-2 bg-light vh-100 p-3">
            <UserSidebar />
          </div>

        </div>
      </div>
    </>
  );
}
