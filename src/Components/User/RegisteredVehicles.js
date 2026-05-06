import React, { useEffect, useState } from "react";
import Footer from "../Common/Footer";
import { api } from "../../utils/api";

const RegisteredVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null); // for detail modal

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/users/vehicles/my");
      if (res.status === 401) {
        setError("Not logged in. Please login first.");
        return;
      }
      if (res.status === 404) {
        setVehicles([]);
        return;
      }
      if (!res.ok) throw new Error("Failed to fetch vehicles");
      const data = await res.json();
      // backend returns single object or array — normalize to array
      setVehicles(Array.isArray(data) ? data : [data]);
    } catch (err) {
      console.error(err);
      setError("Could not load your vehicles. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: "registrationNumber", label: "Registration No.", icon: "🔖" },
    { key: "ownerName", label: "Owner Name", icon: "👤" },
    { key: "vehicleModel", label: "Vehicle Model", icon: "🚗" },
    { key: "vehicleColor", label: "Color", icon: "🎨" },
    { key: "engineNumber", label: "Engine Number", icon: "⚙️" },
    { key: "chassisNumber", label: "Chassis Number", icon: "🔩" },
  ];

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-3 text-muted">Loading your vehicles...</p>
      </div>
    );

  return (
    <div className="container mt-4 mb-5">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
        <div>
          <h4 className="mb-0 fw-semibold">🚗 Registered Vehicles</h4>
          <small className="text-muted">Your registered vehicle details</small>
        </div>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={fetchVehicles}
        >
          🔄 Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-3">
          <span style={{ fontSize: 24 }}>⚠️</span>
          <div>
            <strong>Error:</strong> {error}
            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={fetchVehicles}
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* No vehicles */}
      {!error && vehicles.length === 0 && (
        <div className="card shadow-sm text-center py-5">
          <div style={{ fontSize: 56 }}>🚘</div>
          <h5 className="mt-3 fw-semibold">No Vehicles Registered Yet</h5>
          <p className="text-muted mb-4">
            You haven't registered any vehicle yet.
            <br />
            Register your vehicle to get started.
          </p>
          <div>
            <a href="/registerVehicle" className="btn btn-primary px-4">
              ➕ Register Vehicle
            </a>
          </div>
        </div>
      )}

      {/* Vehicle cards */}
      {!error && vehicles.length > 0 && (
        <div className="row g-3">
          {vehicles.map((v) => (
            <div className="col-md-6 col-lg-4" key={v.registrationNumber}>
              <div
                className="card shadow-sm h-100 border-0"
                style={{ cursor: "pointer" }}
                onClick={() => setSelected(v)}
              >
                <div className="card-body">
                  {/* Card header */}
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center text-white"
                      style={{
                        width: 48,
                        height: 48,
                        fontSize: 22,
                        background: "#1e4d8c",
                        flexShrink: 0,
                      }}
                    >
                      🚗
                    </div>
                    <div>
                      <div className="fw-bold" style={{ fontSize: 15 }}>
                        {v.vehicleModel}
                      </div>
                      <div className="text-muted" style={{ fontSize: 12 }}>
                        {v.registrationNumber}
                      </div>
                    </div>
                  </div>

                  <hr className="my-2" />

                  {/* Quick info */}
                  <table className="table table-sm table-borderless mb-0">
                    <tbody>
                      {[
                        ["👤 Owner", v.ownerName],
                        ["🎨 Color", v.vehicleColor],
                        ["⚙️ Engine", v.engineNumber],
                      ].map(([label, value]) => (
                        <tr key={label}>
                          <td
                            style={{ fontSize: 12, color: "#888", width: 90 }}
                          >
                            {label}
                          </td>
                          <td style={{ fontSize: 13, fontWeight: 500 }}>
                            {value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="mt-3 text-end">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(v);
                      }}
                    >
                      👁 View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="modal show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-0">
                <h5 className="modal-title fw-semibold">🚗 Vehicle Details</h5>
                <button
                  className="btn-close"
                  onClick={() => setSelected(null)}
                />
              </div>
              <div className="modal-body">
                <table className="table table-bordered">
                  <tbody>
                    {fields.map(({ key, label, icon }) => (
                      <tr key={key}>
                        <th style={{ width: "40%", fontSize: 13 }}>
                          {icon} {label}
                        </th>
                        <td style={{ fontSize: 14, fontWeight: 500 }}>
                          {selected[key]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="modal-footer border-0">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegisteredVehicles;
