import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Common/Header";
import Footer from "./Common/Footer";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const navigate = useNavigate();

  const SubmitHandler = async (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select role");
      return;
    }

    let apiUrl = "";

    if (role === "USER") {
      apiUrl = "http://localhost:8080/api/users/user-login";
    } else if (role === "ADMIN") {
      apiUrl = "http://localhost:8080/api/admin/admin-login";
    }

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username: username,
          password: password,
          role: role,
        }),
      });

      if (!response.ok) {
        throw new Error("Invalid credentials");
      }

      const data = await response.json();
      localStorage.setItem("userId", data.id);
      localStorage.setItem("userRole", data.role);
      localStorage.setItem("userName", data.fullname);

      if (data) {
        alert("Login Successful!");

        if (data.role === "ADMIN") {
          navigate("/admin-dashboard");
        } else {
          navigate("/user-dashboard");
        }

        // Clear form
        setUsername("");
        setPassword("");
        setRole("");
      }
    } catch (error) {
      alert("Invalid Username or Password");
    }
  };

  return (
    <>
      <Header />

      <div className="container d-flex justify-content-center align-items-center mt-5">
        <div className="card p-4 shadow " style={{ width: "460px" }}>
          <h4 className="text-center mb-3">Login</h4>

          <form onSubmit={SubmitHandler}>
            <input
              className="form-control mb-3"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select Role</option>
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>

            <button className="btn btn-primary w-100 mt-4">Login</button>
          </form>

          <p className="text-center mt-3">
            Don’t have an account? <Link to="/signup">Signup</Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
