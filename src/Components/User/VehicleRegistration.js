import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../Common/Footer";
import { api } from "../../utils/api";

const fields = [
  {
    key: "registrationNumber",
    label: "Registration Number",
    placeholder: "Enter Registration Number",
  },
  { key: "ownerName", label: "Owner Name", placeholder: "Enter Owner Name" },
  {
    key: "vehicleModel",
    label: "Vehicle Model",
    placeholder: "Enter Vehicle Model",
  },
  {
    key: "vehicleColor",
    label: "Vehicle Color",
    placeholder: "Enter Vehicle Color",
  },
  {
    key: "engineNumber",
    label: "Engine Number",
    placeholder: "Enter Engine Number",
  },
  {
    key: "chassisNumber",
    label: "Chassis Number",
    placeholder: "Enter Chassis Number",
  },
];

export default function VehicleRegistration() {
  const [formData, setFormData] = useState({
    registrationNumber: "",
    ownerName: "",
    vehicleModel: "",
    vehicleColor: "",
    engineNumber: "",
    chassisNumber: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("info");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await api.post("/api/users/vehicle-registration", formData);
      const data = await res.json();

      if (res.status === 409) {
        setMsgType("warning");
        setMessage(data.message || "Vehicle already registered!");
        return;
      }
      if (!res.ok) {
        setMsgType("danger");
        setMessage(data.message || "Registration failed. Please try again.");
        return;
      }

      setMsgType("success");
      setMessage(data.message || "Vehicle Registered Successfully!");
      setFormData({
        registrationNumber: "",
        ownerName: "",
        vehicleModel: "",
        vehicleColor: "",
        engineNumber: "",
        chassisNumber: "",
      });
    } catch (error) {
      setMsgType("danger");
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isFormComplete = Object.values(formData).every((f) => f.trim() !== "");

  return (
    <>
      <div className="container mt-1" style={{ maxWidth: "100%" }}>
        <div
          className="card"
          style={{
            border: "1px solid #dee2e6",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {/* ── Blue header banner ── */}
          <div
            style={{
              background: "#1a73e8",
              color: "#fff",
              padding: "14px 20px",
            }}
          >
            <h5 style={{ margin: 0, fontWeight: 600 }}>Vehicle Registration</h5>
          </div>

          <div className="card-body" style={{ padding: "24px 20px" }}>
            {/* Alert message */}
            {message && (
              <div className={`alert alert-${msgType}`}>
                {msgType === "success" && "✅ "}
                {msgType === "warning" && "⚠️ "}
                {msgType === "danger" && "❌ "}
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* ── 2-column grid ── */}
              <div className="row g-3">
                {fields.map(({ key, label, placeholder }) => (
                  <div className="col-md-6" key={key}>
                    <label
                      className="form-label"
                      style={{
                        fontWeight: 500,
                        fontSize: "0.9rem",
                        color: "#333",
                      }}
                    >
                      {label} <span style={{ color: "#dc3545" }}>*</span>
                    </label>
                    <input
                      type="text"
                      name={key}
                      className="form-control"
                      placeholder={placeholder}
                      value={formData[key]}
                      onChange={handleChange}
                      required
                      style={{ fontSize: "0.9rem" }}
                    />
                  </div>
                ))}
              </div>

              {/* ── Submit button ── */}
              <button
                type="submit"
                disabled={!isFormComplete || loading}
                className="btn btn-primary w-100 mt-4"
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    />
                    Registering...
                  </>
                ) : (
                  "Register Vehicle"
                )}
              </button>

              {!isFormComplete && (
                <small className="text-muted d-block text-center mt-2">
                  Please fill all fields to enable registration
                </small>
              )}
            </form>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
