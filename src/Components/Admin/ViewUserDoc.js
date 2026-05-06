import React, { useState, useEffect } from "react";

const parseDocData = (byteArray) => {
  if (!byteArray) return null;
  let base64 = null;
  if (typeof byteArray === "string" && byteArray.startsWith("data:")) {
    const isPdf = byteArray.startsWith("data:application/pdf");
    base64 = byteArray.split(",")[1];
    return { src: byteArray, isPdf, base64 };
  }
  if (typeof byteArray === "string" && byteArray.length > 0) base64 = byteArray;
  if (Array.isArray(byteArray)) {
    try {
      const uint8 = new Uint8Array(byteArray);
      let binary = "";
      const chunkSize = 8192;
      for (let i = 0; i < uint8.length; i += chunkSize)
        binary += String.fromCharCode(...uint8.subarray(i, i + chunkSize));
      base64 = btoa(binary);
    } catch (e) {
      return null;
    }
  }
  if (!base64) return null;
  const isPdf = base64.startsWith("JVBER");
  const isPng = base64.startsWith("iVBO");
  const mimeType = isPdf
    ? "application/pdf"
    : isPng
      ? "image/png"
      : "image/jpeg";
  return { src: `data:${mimeType};base64,${base64}`, isPdf, base64, mimeType };
};

const openPdfBlob = (base64) => {
  try {
    const byteCharacters = atob(base64);
    const byteNumbers = new Uint8Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++)
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    const blob = new Blob([byteNumbers], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, "_blank");
    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
  } catch (e) {
    alert("Could not open PDF.");
  }
};

const statusColor = (status) => {
  if (status === "APPROVED") return { bg: "#EAF3DE", text: "#3B6D11" };
  if (status === "REJECTED") return { bg: "#FCEBEB", text: "#A32D2D" };
  return { bg: "#FFF8E1", text: "#854F0B" };
};

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInitials = (name) =>
  (name || "?")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const ViewUserDoc = ({ user, docs, onClose, onDocStatusUpdate }) => {
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [vehiclesLoading, setVehiclesLoading] = useState(true);
  const [vehiclesError, setVehiclesError] = useState("");
  const [activeTab, setActiveTab] = useState("documents");

  // Confirm popup state
  const [confirmPopup, setConfirmPopup] = useState({
    show: false,
    docId: null,
    newStatus: null,
    userId: null,
  });

  // QR code modal state
  const [qrModal, setQrModal] = useState({
    show: false,
    qrBase64: null,
    docId: null,
  });

  useEffect(() => {
    if (!user?.id) return;
    fetchVehicles();
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchVehicles = async () => {
    setVehiclesLoading(true);
    setVehiclesError("");
    try {
      const response = await fetch(
        `http://localhost:8080/api/admin/users/${user.id}/vehicles`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        },
      );
      if (!response.ok) throw new Error("Failed to fetch vehicles");
      const data = await response.json();
      setVehicles(Array.isArray(data) ? data : []);
    } catch (err) {
      setVehiclesError("Could not load vehicles.");
    } finally {
      setVehiclesLoading(false);
    }
  };

  // ✅ Show confirm popup before approve/reject
  const handleStatusClick = (docId, newStatus) => {
    setConfirmPopup({ show: true, docId, newStatus, userId: user.id });
  };

  // ✅ Confirmed — call backend
  const handleConfirmStatus = async () => {
    const { docId, newStatus, userId } = confirmPopup;
    setConfirmPopup({
      show: false,
      docId: null,
      newStatus: null,
      userId: null,
    });

    try {
      // Send userId only for APPROVED so backend can generate QR
      const url =
        newStatus === "APPROVED"
          ? `http://localhost:8080/api/admin/documents/${docId}/status?status=${newStatus}&userId=${userId}`
          : `http://localhost:8080/api/admin/documents/${docId}/status?status=${newStatus}`;

      const response = await fetch(url, {
        method: "PUT",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Status update failed");

      const result = await response.json();

      // Update parent state
      onDocStatusUpdate(docId, newStatus);

      // ✅ Show QR code modal if approved and QR was returned
      if (newStatus === "APPROVED" && result.qrCode) {
        setQrModal({ show: true, qrBase64: result.qrCode, docId });
      }
    } catch (err) {
      alert("Failed to update document status.");
    }
  };

  // ✅ Download QR code as PNG
  const downloadQR = () => {
    const link = document.createElement("a");
    link.href = `data:image/png;base64,${qrModal.qrBase64}`;
    link.download = `QR_Doc_${qrModal.docId}_${user.fullname?.replace(/\s+/g, "_")}.png`;
    link.click();
  };

  const renderDocCell = (label, data) => {
    const parsed = parseDocData(data);
    return (
      <div className="col-6 col-md-3" key={label}>
        <div
          style={{
            fontSize: 11,
            color: "#666",
            fontWeight: 500,
            marginBottom: 4,
          }}
        >
          {label}
        </div>
        {parsed ? (
          parsed.isPdf ? (
            <div
              onClick={() => openPdfBlob(parsed.base64)}
              style={{
                width: "100%",
                height: 100,
                background: "#fff3e0",
                borderRadius: 6,
                border: "1px solid #ffcc80",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                gap: 6,
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#ffe0b2")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#fff3e0")
              }
            >
              <span style={{ fontSize: 28 }}>📄</span>
              <span style={{ fontSize: 11, color: "#e65100", fontWeight: 600 }}>
                Click to View PDF
              </span>
            </div>
          ) : (
            <>
              <img
                src={parsed.src}
                alt={label}
                title="Click to enlarge"
                style={{
                  width: "100%",
                  height: 100,
                  objectFit: "cover",
                  borderRadius: 6,
                  border: "1px solid #eee",
                  cursor: "zoom-in",
                  background: "#fff",
                  display: "block",
                }}
                onClick={() => setLightboxSrc(parsed.src)}
                onError={(e) => {
                  e.target.style.display = "none";
                  if (e.target.nextSibling)
                    e.target.nextSibling.style.display = "flex";
                }}
              />
              <div
                style={{
                  width: "100%",
                  height: 100,
                  background: "#f0f0f0",
                  borderRadius: 6,
                  display: "none",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  color: "#bbb",
                }}
              >
                Could not load
              </div>
            </>
          )
        ) : (
          <div
            style={{
              width: "100%",
              height: 100,
              background: "#f0f0f0",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              color: "#bbb",
            }}
          >
            Not uploaded
          </div>
        )}
      </div>
    );
  };

  const sortedDocs = [...docs].sort(
    (a, b) =>
      new Date(b.createdAt || b.created_at) -
      new Date(a.createdAt || a.created_at),
  );

  const tabStyle = (tab) => ({
    padding: "6px 20px",
    borderRadius: 20,
    border: "none",
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.15s",
    background: activeTab === tab ? "#185FA5" : "#F1F5F9",
    color: activeTab === tab ? "#fff" : "#555",
  });

  const getVehicleFields = (v) => [
    ["Registration No.", v.registrationNumber ?? v.registration_number ?? "—"],
    ["Owner Name", v.ownerName ?? v.owner_name ?? "—"],
    ["Vehicle Model", v.vehicleModel ?? v.vehicle_model ?? "—"],
    ["Color", v.vehicleColor ?? v.vehicle_color ?? v.color ?? "—"],
    ["Engine No.", v.engineNumber ?? v.engine_number ?? "—"],
    ["Chassis No.", v.chassisNumber ?? v.chassis_number ?? "—"],
  ];

  return (
    <>
      {/* ══════════════ MAIN MODAL ══════════════ */}
      <div
        className="modal show d-block"
        style={{ background: "rgba(0,0,0,0.55)" }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow">
            {/* Header */}
            <div className="modal-header border-0 pb-0">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center text-white flex-shrink-0"
                  style={{
                    width: 48,
                    height: 48,
                    fontSize: 16,
                    fontWeight: 700,
                    background: "#185FA5",
                  }}
                >
                  {getInitials(user.fullname)}
                </div>
                <div>
                  <h5 className="modal-title fw-semibold mb-0">
                    {user.fullname}
                  </h5>
                  <small className="text-muted">{user.email}</small>
                </div>
              </div>
              <button className="btn-close ms-auto" onClick={onClose} />
            </div>

            {/* Body */}
            <div className="modal-body pt-3">
              {/* User Details Card */}
              <div
                className="rounded-3 p-3 mb-4"
                style={{ background: "#F7F9FC", border: "1px solid #E8EDF3" }}
              >
                <div
                  className="fw-semibold mb-2"
                  style={{ fontSize: 13, color: "#185FA5" }}
                >
                  👤 User Details
                </div>
                <div className="row g-2">
                  {[
                    ["User ID", user.id],
                    ["Username", `@${user.username}`],
                    ["Mobile No.", user.mob_no],
                    ["Role", user.role],
                    ["Account Status", user.status],
                    ["Registered On", formatDate(user.registered_on)],
                  ].map(([label, val]) => (
                    <div className="col-6 col-md-4" key={label}>
                      <div
                        style={{ fontSize: 11, color: "#888", marginBottom: 1 }}
                      >
                        {label}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>
                        {val || "—"}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div className="d-flex gap-2 mb-4">
                <button
                  style={tabStyle("documents")}
                  onClick={() => setActiveTab("documents")}
                >
                  📄 Documents
                  <span
                    className="ms-2 badge"
                    style={{
                      background:
                        activeTab === "documents"
                          ? "rgba(255,255,255,0.25)"
                          : "#E6F1FB",
                      color: activeTab === "documents" ? "#fff" : "#185FA5",
                      fontSize: 10,
                    }}
                  >
                    {docs.length}
                  </span>
                </button>
                <button
                  style={tabStyle("vehicles")}
                  onClick={() => setActiveTab("vehicles")}
                >
                  🚗 Vehicles
                  <span
                    className="ms-2 badge"
                    style={{
                      background:
                        activeTab === "vehicles"
                          ? "rgba(255,255,255,0.25)"
                          : "#E6F1FB",
                      color: activeTab === "vehicles" ? "#fff" : "#185FA5",
                      fontSize: 10,
                    }}
                  >
                    {vehicles.length}
                  </span>
                </button>
              </div>

              {/* ── DOCUMENTS TAB ── */}
              {activeTab === "documents" && (
                <>
                  <div className="fw-semibold mb-3" style={{ fontSize: 14 }}>
                    📄 Submitted Documents
                    <span
                      className="ms-2 text-muted fw-normal"
                      style={{ fontSize: 12 }}
                    >
                      ({docs.length} total)
                    </span>
                  </div>

                  {docs.length === 0 ? (
                    <div className="text-center text-muted py-4">
                      No documents submitted by this user.
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-3">
                      {sortedDocs.map((doc) => {
                        const sc = statusColor(doc.status);
                        return (
                          <div
                            key={doc.id}
                            className="rounded-3 p-3"
                            style={{
                              background: "#FAFBFC",
                              border: "1px solid #EEF1F5",
                            }}
                          >
                            {/* Doc header */}
                            <div className="d-flex align-items-center justify-content-between mb-3">
                              <div className="d-flex align-items-center gap-2">
                                <span
                                  style={{
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: "#444",
                                  }}
                                >
                                  📋 Application #{doc.id}
                                </span>
                                <span style={{ fontSize: 12, color: "#aaa" }}>
                                  •{" "}
                                  {formatDate(doc.createdAt || doc.created_at)}
                                </span>
                              </div>
                              <div className="d-flex align-items-center gap-2">
                                <span
                                  className="badge px-3 py-1"
                                  style={{
                                    background: sc.bg,
                                    color: sc.text,
                                    fontSize: 12,
                                    fontWeight: 600,
                                  }}
                                >
                                  {doc.status}
                                </span>
                                {/* ✅ Show QR button if already approved and QR exists */}
                                {doc.status === "APPROVED" && doc.qrCode && (
                                  <button
                                    className="btn btn-sm btn-outline-primary"
                                    style={{ fontSize: 11 }}
                                    onClick={() =>
                                      setQrModal({
                                        show: true,
                                        qrBase64: doc.qrCode,
                                        docId: doc.id,
                                      })
                                    }
                                  >
                                    📱 View QR
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Document thumbnails */}
                            <div className="row g-2 mb-3">
                              {renderDocCell(
                                "🪪 Driving License",
                                doc.drivingLicense ?? doc.driving_license,
                              )}
                              {renderDocCell(
                                "🚗 Vehicle RC",
                                doc.vehicleRC ??
                                  doc.vehiclerc ??
                                  doc.vehicle_rc,
                              )}
                              {renderDocCell("🛡 Insurance", doc.insurance)}
                              {renderDocCell("💨 PUC Certificate", doc.puc)}
                            </div>

                            {/* ✅ Approve / Reject with confirm popup */}
                            <div className="d-flex gap-2 align-items-center">
                              {doc.status !== "APPROVED" && (
                                <button
                                  className="btn btn-success btn-sm px-4"
                                  onClick={() =>
                                    handleStatusClick(doc.id, "APPROVED")
                                  }
                                >
                                  ✅ Approve
                                </button>
                              )}
                              {doc.status !== "REJECTED" && (
                                <button
                                  className="btn btn-danger btn-sm px-4"
                                  onClick={() =>
                                    handleStatusClick(doc.id, "REJECTED")
                                  }
                                >
                                  ❌ Reject
                                </button>
                              )}
                              {doc.status === "APPROVED" && (
                                <span
                                  className="text-success ms-1"
                                  style={{ fontSize: 12 }}
                                >
                                  ✔ Approved — click Reject to change
                                </span>
                              )}
                              {doc.status === "REJECTED" && (
                                <span
                                  className="text-danger ms-1"
                                  style={{ fontSize: 12 }}
                                >
                                  ✘ Rejected — click Approve to change
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              {/* ── VEHICLES TAB ── */}
              {activeTab === "vehicles" && (
                <>
                  <div className="fw-semibold mb-3" style={{ fontSize: 14 }}>
                    🚗 Registered Vehicles
                    <span
                      className="ms-2 text-muted fw-normal"
                      style={{ fontSize: 12 }}
                    >
                      ({vehicles.length} total)
                    </span>
                  </div>

                  {vehiclesLoading ? (
                    <div className="text-center py-4">
                      <div
                        className="spinner-border spinner-border-sm text-primary"
                        role="status"
                      />
                      <p className="mt-2 text-muted" style={{ fontSize: 13 }}>
                        Loading vehicles...
                      </p>
                    </div>
                  ) : vehiclesError ? (
                    <div className="alert alert-danger d-flex align-items-center gap-2 py-2">
                      <span>⚠️</span>
                      <span style={{ fontSize: 13 }}>{vehiclesError}</span>
                      <button
                        className="btn btn-sm btn-outline-danger ms-auto"
                        onClick={fetchVehicles}
                      >
                        🔄 Retry
                      </button>
                    </div>
                  ) : vehicles.length === 0 ? (
                    <div className="text-center text-muted py-4">
                      No vehicles registered by this user.
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-3">
                      {vehicles.map((vehicle, idx) => (
                        <div
                          key={
                            vehicle.registrationNumber ??
                            vehicle.registration_number ??
                            idx
                          }
                          className="rounded-3 p-3"
                          style={{
                            background: "#FAFBFC",
                            border: "1px solid #EEF1F5",
                          }}
                        >
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <div className="d-flex align-items-center gap-2">
                              <span style={{ fontSize: 20 }}>🚗</span>
                              <span
                                style={{
                                  fontSize: 14,
                                  fontWeight: 600,
                                  color: "#185FA5",
                                }}
                              >
                                {vehicle.registrationNumber ??
                                  vehicle.registration_number ??
                                  "—"}
                              </span>
                            </div>
                            <span
                              className="badge px-3 py-1"
                              style={{
                                background: "#E6F1FB",
                                color: "#185FA5",
                                fontSize: 11,
                                fontWeight: 600,
                              }}
                            >
                              #{idx + 1}
                            </span>
                          </div>
                          <div className="row g-2">
                            {getVehicleFields(vehicle).map(([label, val]) => (
                              <div className="col-6 col-md-4" key={label}>
                                <div
                                  style={{
                                    fontSize: 11,
                                    color: "#888",
                                    marginBottom: 1,
                                  }}
                                >
                                  {label}
                                </div>
                                <div style={{ fontSize: 13, fontWeight: 500 }}>
                                  {val || "—"}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            <div className="modal-footer border-0">
              <button className="btn btn-outline-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════ CONFIRM POPUP ══════════════ */}
      {confirmPopup.show && (
        <div
          className="modal show d-block"
          style={{ background: "rgba(0,0,0,0.65)", zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-body text-center py-4 px-4">
                {/* Icon */}
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    margin: "0 auto 16px",
                    background:
                      confirmPopup.newStatus === "APPROVED"
                        ? "#EAF3DE"
                        : "#FCEBEB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                  }}
                >
                  {confirmPopup.newStatus === "APPROVED" ? "✅" : "❌"}
                </div>

                <h6 className="fw-bold mb-1" style={{ fontSize: 16 }}>
                  {confirmPopup.newStatus === "APPROVED"
                    ? "Approve Documents?"
                    : "Reject Documents?"}
                </h6>
                <p className="text-muted mb-1" style={{ fontSize: 13 }}>
                  {confirmPopup.newStatus === "APPROVED"
                    ? "This will approve the documents and generate a QR code with all user, vehicle and document details."
                    : "This will reject the submitted documents. The user will need to re-upload."}
                </p>
                <p style={{ fontSize: 12, color: "#888" }}>
                  Application #{confirmPopup.docId} — {user.fullname}
                </p>

                <div className="d-flex gap-2 justify-content-center mt-3">
                  <button
                    className="btn btn-outline-secondary btn-sm px-4"
                    onClick={() =>
                      setConfirmPopup({
                        show: false,
                        docId: null,
                        newStatus: null,
                        userId: null,
                      })
                    }
                  >
                    Cancel
                  </button>
                  <button
                    className={`btn btn-sm px-4 ${confirmPopup.newStatus === "APPROVED" ? "btn-success" : "btn-danger"}`}
                    onClick={handleConfirmStatus}
                  >
                    {confirmPopup.newStatus === "APPROVED"
                      ? "✅ Yes, Approve"
                      : "❌ Yes, Reject"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ QR CODE MODAL ══════════════ */}
      {qrModal.show && qrModal.qrBase64 && (
        <div
          className="modal show d-block"
          style={{ background: "rgba(0,0,0,0.65)", zIndex: 1070 }}
          onClick={(e) =>
            e.target === e.currentTarget &&
            setQrModal({ show: false, qrBase64: null, docId: null })
          }
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-body text-center py-4 px-4">
                {/* Success header */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    margin: "0 auto 12px",
                    background: "#EAF3DE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                  }}
                >
                  ✅
                </div>

                <h6 className="fw-bold mb-1" style={{ color: "#3B6D11" }}>
                  Documents Approved!
                </h6>
                <p className="text-muted mb-3" style={{ fontSize: 13 }}>
                  QR code generated for <strong>{user.fullname}</strong>
                </p>

                {/* QR Code image */}
                <div
                  style={{
                    background: "#fff",
                    border: "2px solid #E8EDF3",
                    borderRadius: 12,
                    padding: 16,
                    display: "inline-block",
                    marginBottom: 16,
                  }}
                >
                  <img
                    src={`data:image/png;base64,${qrModal.qrBase64}`}
                    alt="QR Code"
                    style={{ width: 220, height: 220, display: "block" }}
                  />
                </div>

                <p style={{ fontSize: 11, color: "#888", marginBottom: 16 }}>
                  Scan this QR code to view user, vehicle &amp; document details
                </p>

                {/* Action buttons */}
                <div className="d-flex gap-2 justify-content-center">
                  <button
                    className="btn btn-primary btn-sm px-4"
                    onClick={downloadQR}
                  >
                    ⬇️ Download QR
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm px-4"
                    onClick={() =>
                      setQrModal({ show: false, qrBase64: null, docId: null })
                    }
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.88)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "zoom-out",
          }}
          onClick={() => setLightboxSrc(null)}
        >
          <img
            src={lightboxSrc}
            alt="Full size"
            style={{
              maxWidth: "92vw",
              maxHeight: "90vh",
              borderRadius: 10,
              boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
            }}
          />
          <button
            style={{
              position: "absolute",
              top: 18,
              right: 22,
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "#fff",
              fontSize: 24,
              borderRadius: "50%",
              width: 40,
              height: 40,
              cursor: "pointer",
              lineHeight: 1,
            }}
            onClick={() => setLightboxSrc(null)}
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
};

export default ViewUserDoc;
