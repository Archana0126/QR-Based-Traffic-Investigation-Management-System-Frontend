import React, { useState } from "react";
import Header from "./Common/Header";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role , setRole] = useState("");

  const navigate = useNavigate()

  const SubmitHandler = (e) => {
     e.preventDefault();

     if(
        username === "admin" &&
        password === "admin123" &&
        role === "admin"
     )
     {
      alert("Admin Login Successful");
      navigate("/admin-dashboard");
    }
    else if (
      username === "user" &&
      password === "user123" &&
      role === "user"
    ) {
      alert("User Login Successful");
      navigate("/user-dashboard");
    } 
    else {
      alert("Invalid Credentials");
    } 
  }

  return (
    <>
      <Header></Header>
      <div className="container d-flex justify-content-center align-items-center mt-5">
        <div className="card p-4 shadow" style={{ width: "460px" }}>
          <h4 className="text-center mb-3">Login</h4>

          <form onSubmit={SubmitHandler}>
            <input
              className="form-control mb-3"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <select class="form-select" 
            onChange={(e) => setRole(e.target.value)}
            required
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button className="btn btn-primary w-100 mt-4">Login</button>
          </form>

          <p className="text-center mt-3">
            Don’t have an account? <Link to="/signup">Signup</Link>
          </p>
        </div>
      </div>
    </>
  );
}
