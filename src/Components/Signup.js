import React, { useState } from "react";
import Header from "./Common/Header";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [mobno, setMobno] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const SubmitHandler = (e) => {
    e.preventDefault();

    // Manual validation
    if (username && email && password) {
      alert("Signup Successful!");
      navigate("/");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <>
      <Header />
      <div className="container d-flex justify-content-center align-items-center mt-5">
        <div className="card p-4 shadow" style={{ width: "460px" }}>
          <h4 className="text-center mb-3">User Signup</h4>

          <form onSubmit={SubmitHandler}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="tel"
              className="form-control mb-4"
              placeholder="Mobile Number"
              maxLength="10"
              onChange={(e) => setMobno(e.target.value)}
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="btn btn-success w-100 mt-2">Signup</button>
          </form>

          <p className="text-center mt-3">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </div>
      </div>
    </>
  );
}
