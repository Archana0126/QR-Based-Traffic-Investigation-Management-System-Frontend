import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const VehicleVerification = () => {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ✅ Update this URL after deploying backend to Render
        const res = await fetch(
          `https://your-backend.onrender.com/api/verify/${token}`,
        );
        if (!res.ok) {
          setError("Invalid or expired QR code.");
          return;
        }
        const json = await res.json();
        setData(json);
      } catch {
        setError("Could not load verification data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" />
        <p className="mt-2 text-muted">Verifying vehicle...</p>
      </div>
    );

  if (error)
    return (
      <div className="container py-5 text-center">
        <div style={{ fontSize: 48 }}>❌</div>
        <h5 className="mt-3">Verification Failed</h5>
        <p className="text-muted">{error}</p>
      </div>
    );

  const approvedDate = new Date(data.approvedOn).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="container py-4" style={{ maxWidth: 500 }}>
      {/* Header */}
      <div className="text-center mb-4">
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
          style={{ width: 56, height: 56, background: "#d1fae5" }}
        >
          <span style={{ fontSize: 28 }}>✅</span>
        </div>
        <h5 className="fw-semibold mb-1">Vehicle Verified</h5>
        <span
          className="badge"
          style={{ background: "#d1fae5", color: "#065f46" }}
        >
          Documents Approved
        </span>
      </div>

      {/* User Details */}
      <div
        className="card mb-3"
        style={{ border: "1px solid #e5e7eb", borderRadius: 12 }}
      >
        <div className="card-body">
          <p className="fw-semibold mb-3" style={{ fontSize: 14 }}>
            👤 User Details
          </p>
          <hr className="my-2" />
          {[
            ["Name", data.userName],
            ["Email", data.email],
            ["Mobile", data.mobile],
          ].map(([label, value]) => (
            <div key={label} className="mb-2">
              <p className="text-muted mb-0" style={{ fontSize: 11 }}>
                {label}
              </p>
              <p
                className="fw-semibold mb-0"
                style={{ fontSize: 13, wordBreak: "break-all" }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Vehicle Details */}
      <div
        className="card mb-3"
        style={{ border: "1px solid #e5e7eb", borderRadius: 12 }}
      >
        <div className="card-body">
          <p className="fw-semibold mb-3" style={{ fontSize: 14 }}>
            🚗 Vehicle Details
          </p>
          <hr className="my-2" />
          {[
            ["Registration No.", data.registrationNumber],
            ["Model", data.vehicleModel],
            ["Color", data.vehicleColor],
            ["Owner", data.ownerName],
          ].map(([label, value]) => (
            <div key={label} className="mb-2">
              <p className="text-muted mb-0" style={{ fontSize: 11 }}>
                {label}
              </p>
              <p className="fw-semibold mb-0" style={{ fontSize: 13 }}>
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Details */}
      <div
        className="card mb-3"
        style={{ border: "1px solid #e5e7eb", borderRadius: 12 }}
      >
        <div className="card-body">
          <p className="fw-semibold mb-3" style={{ fontSize: 14 }}>
            ⚙️ Technical Details
          </p>
          <hr className="my-2" />
          {[
            ["Engine Number", data.engineNumber],
            ["Chassis Number", data.chassisNumber],
          ].map(([label, value]) => (
            <div key={label} className="mb-2">
              <p className="text-muted mb-0" style={{ fontSize: 11 }}>
                {label}
              </p>
              <p
                className="fw-semibold mb-0"
                style={{ fontSize: 13, fontFamily: "monospace" }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Approval Status */}
      <div
        className="p-3"
        style={{
          background: "#d1fae5",
          borderRadius: 12,
          border: "1px solid #a7f3d0",
        }}
      >
        <div className="d-flex align-items-center gap-2 mb-1">
          <span>📄</span>
          <p
            className="fw-semibold mb-0"
            style={{ fontSize: 13, color: "#065f46" }}
          >
            Documents Approved
          </p>
        </div>
        <p className="mb-0" style={{ fontSize: 11, color: "#065f46" }}>
          Doc ID: {data.docId}
        </p>
        <p className="mb-0" style={{ fontSize: 11, color: "#065f46" }}>
          Approved: {approvedDate}
        </p>
      </div>
    </div>
  );
};

export default VehicleVerification;
