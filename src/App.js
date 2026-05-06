import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";

import Login from "./Components/Login";
import UserHome from "./Components/User/UserHome";
import AdminHome from "./Components/Admin/AdminHome";
import Signup from "./Components/Signup";
import VehicleVerification from "./Components/Officer/VehicleVerification"; // ← new

function App() {
  return (
    <Routes>
      {/* Public — no login required */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/verify/:token" element={<VehicleVerification />} />{" "}
      {/* ← QR opens this */}
      {/* Protected */}
      <Route path="/admin-dashboard" element={<AdminHome />} />
      <Route path="/user-dashboard" element={<UserHome />} />
    </Routes>
  );
}

export default App;
