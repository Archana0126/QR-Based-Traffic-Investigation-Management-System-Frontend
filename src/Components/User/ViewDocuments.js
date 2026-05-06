import React, { useEffect, useState } from "react";
import Footer from "../Common/Footer";
import { api } from "../../utils/api";

const ViewDocuments = () => {
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/users/documents/my");
      if (res.status === 401) {
        setError("You are not logged in. Please login first.");
        return;
      }
      if (res.status === 404) {
        setDoc(null);
        return;
      }
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setDoc(data);
    } catch (err) {
      console.error(err);
      setError("Could not load your documents. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const openPdf = (base64Src) => {
    const base64Data = base64Src.split(",")[1];
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, "_blank");
  };

  // ✅ Returns { src, type } — type is "image" or "pdf"
  const toFileSrc = (data) => {
    if (!data) return null;
    let base64 = null;
    if (typeof data === "string") {
      base64 = data;
    } else {
      try {
        const uint8 = new Uint8Array(data);
        let binary = "";
        for (let i = 0; i < uint8.length; i += 8192) {
          binary += String.fromCharCode(...uint8.subarray(i, i + 8192));
        }
        base64 = btoa(binary);
      } catch (e) {
        console.error("File error:", e);
        return null;
      }
    }
    if (base64.startsWith("/9j/"))
      return { src: `data:image/jpeg;base64,${base64}`, type: "image" };
    if (base64.startsWith("iVBOR"))
      return { src: `data:image/png;base64,${base64}`, type: "image" };
    if (base64.startsWith("JVBER"))
      return { src: `data:application/pdf;base64,${base64}`, type: "pdf" };
    return { src: `data:image/jpeg;base64,${base64}`, type: "image" };
  };

  const statusBadge = (status) => {
    if (status === "APPROVED")
      return <span className="badge bg-success fs-6">✅ Approved</span>;
    if (status === "REJECTED")
      return <span className="badge bg-danger fs-6">❌ Rejected</span>;
    return (
      <span className="badge bg-warning text-dark fs-6">⏳ Pending Review</span>
    );
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const docItems = doc
    ? [
        {
          label: "🪪 Driving License",
          key: "drivingLicense",
          data: doc.drivingLicense,
        },
        { label: "🚗 Vehicle RC", key: "vehicleRC", data: doc.vehicleRC },
        { label: "🛡️ Insurance", key: "insurance", data: doc.insurance },
        { label: "💨 PUC Certificate", key: "puc", data: doc.puc },
      ]
    : [];

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-3 text-muted">Loading your documents...</p>
      </div>
    );

  return (
    <div className="container mt-4 mb-5">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
        <div>
          <h4 className="mb-0 fw-semibold">📂 My Documents</h4>
          <small className="text-muted">
            Your uploaded verification documents
          </small>
        </div>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={fetchDocuments}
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
              onClick={fetchDocuments}
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* No documents yet */}
      {!error && !doc && (
        <div className="card shadow-sm text-center py-5">
          <div style={{ fontSize: 56 }}>📭</div>
          <h5 className="mt-3 fw-semibold">No Documents Uploaded Yet</h5>
          <p className="text-muted mb-4">
            You haven't uploaded your verification documents yet.
            <br />
            Upload them to get your QR code generated.
          </p>
          <div>
            <a href="/upload-documents" className="btn btn-primary px-4">
              📤 Upload Documents Now
            </a>
          </div>
        </div>
      )}

      {/* Documents found */}
      {!error && doc && (
        <div className="card shadow-sm">
          <div className="card-body">
            {/* Status + Info */}
            <div className="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-3">
              <div>
                <table className="table table-sm table-borderless mb-0">
                  <tbody>
                    <tr>
                      <td className="text-muted pe-3" style={{ fontSize: 13 }}>
                        Document ID
                      </td>
                      <td className="fw-semibold" style={{ fontSize: 13 }}>
                        #{doc.id}
                      </td>
                    </tr>
                    <tr>
                      <td className="text-muted pe-3" style={{ fontSize: 13 }}>
                        Submitted On
                      </td>
                      <td className="fw-semibold" style={{ fontSize: 13 }}>
                        {formatDate(doc.createdAt)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div>{statusBadge(doc.status)}</div>
            </div>

            {/* Status alerts */}
            {doc.status === "APPROVED" && (
              <div className="alert alert-success mb-4">
                <strong>✅ Documents Approved!</strong>
                <br />
                Your documents have been verified. Your QR code will be
                generated shortly.
              </div>
            )}
            {doc.status === "REJECTED" && (
              <div className="alert alert-danger mb-4">
                <strong>❌ Documents Rejected</strong>
                <br />
                Your documents were rejected. Please upload correct and clear
                documents.
                <div className="mt-3">
                  <a href="/upload-documents" className="btn btn-danger btn-sm">
                    📤 Re-upload Documents
                  </a>
                </div>
              </div>
            )}
            {doc.status === "PENDING" && (
              <div className="alert alert-warning mb-4">
                <strong>⏳ Under Review</strong>
                <br />
                Your documents are being reviewed by the admin. Please wait.
              </div>
            )}

            <hr />
            <h6 className="fw-semibold mb-3">📎 Uploaded Documents</h6>

            {/* ✅ Document grid — handles BOTH images and PDFs correctly */}
            <div className="row g-3">
              {docItems.map(({ label, key, data }) => {
                const file = toFileSrc(data); // ✅ { src, type } or null
                return (
                  <div className="col-6 col-lg-3" key={key}>
                    <div className="card border h-100">
                      <div className="card-body text-center p-3">
                        <p
                          className="fw-semibold mb-2"
                          style={{ fontSize: 13 }}
                        >
                          {label}
                        </p>

                        {/* ✅ file exists */}
                        {file ? (
                          file.type === "pdf" ? (
                            // ✅ PDF — show icon + View PDF button
                            <div
                              className="d-flex flex-column align-items-center justify-content-center rounded"
                              style={{
                                height: 130,
                                background: "#fff3f3",
                                border: "1px solid #ffcccc",
                              }}
                            >
                              <div style={{ fontSize: 40 }}>📄</div>
                              <small className="text-danger fw-semibold mt-1">
                                PDF File
                              </small>
                              <button
                                className="btn btn-sm btn-outline-danger mt-2"
                                onClick={() => openPdf(file.src)}
                              >
                                View PDF
                              </button>
                            </div>
                          ) : (
                            // ✅ Image — show thumbnail with click to enlarge
                            <>
                              <img
                                src={file.src}
                                alt={label}
                                title="Click to enlarge"
                                className="img-fluid rounded"
                                style={{
                                  width: "100%",
                                  height: 130,
                                  objectFit: "cover",
                                  cursor: "zoom-in",
                                  border: "1px solid #dee2e6",
                                }}
                                onClick={() => setLightbox(file.src)}
                              />
                              <small className="text-muted d-block mt-1">
                                Click to enlarge
                              </small>
                            </>
                          )
                        ) : (
                          // ✅ No file
                          <div
                            className="d-flex align-items-center justify-content-center rounded"
                            style={{
                              height: 130,
                              background: "#f8f9fa",
                              border: "1px dashed #ccc",
                              color: "#aaa",
                              fontSize: 13,
                            }}
                          >
                            Not uploaded
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox — for images only */}
      {lightbox && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.9)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "zoom-out",
          }}
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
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
              background: "rgba(255,255,255,0.2)",
              border: "none",
              color: "#fff",
              fontSize: 20,
              borderRadius: "50%",
              width: 40,
              height: 40,
              cursor: "pointer",
            }}
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ViewDocuments;
