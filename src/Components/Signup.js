import React, { useState } from "react";
import Header from "./Common/Header";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [mobno, setMobno] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const SubmitHandler = async (e) => {
    e.preventDefault();

     const userData = {
      fullname: fullname,
      username: username,
      email: email,
      mobNo: mobno,
      password: password,
      
    };
 
    console.log(userData)
    try {
      await axios.post("http://localhost:8080/api/users/signup", userData);
      alert("Signup Successful!");
      navigate("/");
    } catch (error) {
      alert("Signup Failed!");
      console.error(error);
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
              placeholder="Enter Full Name"
              onChange={(e) => setFullname(e.target.value)}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Username"
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="tel"
              className="form-control mb-4"
              placeholder="Enter Mobile Number"
              maxLength="10"
              onChange={(e) => setMobno(e.target.value)}
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Set Password"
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
