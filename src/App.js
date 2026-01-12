import React from "react";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "./Components/Login";
import UserDashboard from "./Components/User/UserDashboard";
import AdminDashboard from "./Components/Admin/AdminDashboard";
import Signup from "./Components/Signup";



function App() {
  return (
    <>
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard/>} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
         <Route path="/signup" element={<Signup />} />
      </Routes>
      </BrowserRouter>
      </div>
      </>
  );
}

export default App;
