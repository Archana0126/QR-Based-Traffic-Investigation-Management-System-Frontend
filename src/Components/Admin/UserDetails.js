import React, { useState, useEffect } from "react";
import ViewUserDoc from "./ViewUserDoc";

const ROLES = ["All", "USER", "OFFICER"];
const STATUSES = ["All", "ACTIVE", "INACTIVE"];

const UserDetails = () => {
  const [users, setUsers] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedUserForDocs, setSelectedUserForDocs] = useState(null);
  const [showUserDocsModal, setShowUserDocsModal] = useState(false);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  useEffect(() => {
    fetchUsers();
    fetchDocuments();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://localhost:8080/api/admin/users", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch users");
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError("Could not load users. Make sure your backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDocuments = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/admin/documents",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        },
      );
      if (!response.ok) throw new Error("Failed to fetch documents");
      const data = await response.json();
      setDocuments(data);
    } catch (err) {
      console.error("Could not load documents.", err);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchSearch =
      (u.fullname || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.username || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.mob_no || "").includes(search);
    const matchRole = roleFilter === "All" || u.role === roleFilter;
    const matchStatus = statusFilter === "All" || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const getDocsForUser = (userId) =>
    documents.filter((d) => {
      const docUserId = d.userId ?? d.user_id ?? d.user?.id ?? null;
      return Number(docUserId) === Number(userId);
    });

  const toggleStatus = async (user) => {
    const newStatus = user.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    try {
      const response = await fetch(
        `http://localhost:8080/api/admin/users/${user.id}/status?status=${newStatus}`,
        { method: "PUT", credentials: "include" },
      );
      if (!response.ok) throw new Error("Status update failed");
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)),
      );
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/admin/users/${deleteTargetId}`,
        { method: "DELETE", credentials: "include" },
      );
      if (!response.ok) throw new Error("Delete failed");
      setUsers((prev) => prev.filter((u) => u.id !== deleteTargetId));
      setShowDeleteConfirm(false);
    } catch (err) {
      alert("Failed to delete user.");
    }
  };

  // Callback from ViewUserDoc — keeps documents state in sync
  const handleDocStatusUpdate = (docId, newStatus) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? { ...d, status: newStatus } : d)),
    );
  };

  const getInitials = (name) =>
    (name || "?")
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const avatarColors = ["#185FA5", "#3B6D11", "#993556", "#854F0B", "#533AB7"];

  return (
    <div>
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
        <div>
          <h4 className="mb-0 fw-semibold">Admin Panel</h4>
          <small className="text-muted">Manage users and documents</small>
        </div>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => {
            fetchUsers();
            fetchDocuments();
          }}
        >
          🔄 Refresh All
        </button>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        {[
          {
            label: "Total Users",
            value: users.length,
            icon: "👥",
            color: "#E6F1FB",
            text: "#185FA5",
          },
          {
            label: "Active",
            value: users.filter((u) => u.status === "ACTIVE").length,
            icon: "✅",
            color: "#EAF3DE",
            text: "#3B6D11",
          },
          {
            label: "Pending Docs",
            value: documents.filter((d) => d.status === "PENDING").length,
            icon: "📄",
            color: "#FFF8E1",
            text: "#854F0B",
          },
          {
            label: "Officers",
            value: users.filter((u) => u.role === "OFFICER").length,
            icon: "🛡️",
            color: "#FAEEDA",
            text: "#854F0B",
          },
        ].map((card) => (
          <div className="col-6 col-md-3" key={card.label}>
            <div
              className="rounded-3 p-3 d-flex align-items-center gap-3"
              style={{ background: card.color }}
            >
              <span style={{ fontSize: 24 }}>{card.icon}</span>
              <div>
                <div
                  style={{ fontSize: 22, fontWeight: 600, color: card.text }}
                >
                  {card.value}
                </div>
                <div style={{ fontSize: 12, color: card.text }}>
                  {card.label}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search / Filter */}
      <div className="d-flex gap-2 flex-wrap mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search name, email, username, mobile..."
          style={{ width: 280 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-select"
          style={{ width: 130 }}
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          {ROLES.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <select
          className="form-select"
          style={{ width: 130 }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <small className="text-muted align-self-center">
          {filteredUsers.length} of {users.length} users
        </small>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-3 text-muted">Loading users...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger d-flex align-items-center gap-3">
          <span style={{ fontSize: 28 }}>⚠️</span>
          <div>
            <strong>Error</strong>
            <p className="mb-1 mt-1">{error}</p>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={fetchUsers}
            >
              🔄 Retry
            </button>
          </div>
        </div>
      ) : (
        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="ps-3">User</th>
                    <th>Username</th>
                    <th>Mobile No.</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Registered On</th>
                    <th>Documents</th>
                    <th className="text-center pe-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-5 text-muted">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user, idx) => {
                      const userDocs = getDocsForUser(user.id);
                      const pendingCount = userDocs.filter(
                        (d) => d.status === "PENDING",
                      ).length;
                      return (
                        <tr key={user.id}>
                          <td className="ps-3">
                            <div className="d-flex align-items-center gap-2">
                              <div
                                className="rounded-circle d-flex align-items-center justify-content-center text-white"
                                style={{
                                  width: 36,
                                  height: 36,
                                  fontSize: 13,
                                  fontWeight: 600,
                                  flexShrink: 0,
                                  background:
                                    avatarColors[idx % avatarColors.length],
                                }}
                              >
                                {getInitials(user.fullname)}
                              </div>
                              <div>
                                <div style={{ fontWeight: 500, fontSize: 14 }}>
                                  {user.fullname}
                                </div>
                                <div style={{ fontSize: 12, color: "#888" }}>
                                  {user.email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td style={{ fontSize: 13, color: "#555" }}>
                            @{user.username}
                          </td>
                          <td style={{ fontSize: 14 }}>{user.mob_no}</td>
                          <td>
                            <span
                              className="badge"
                              style={{
                                background:
                                  user.role === "OFFICER"
                                    ? "#FAEEDA"
                                    : "#F1EFE8",
                                color:
                                  user.role === "OFFICER"
                                    ? "#854F0B"
                                    : "#5F5E5A",
                                fontWeight: 500,
                                fontSize: 12,
                              }}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td>
                            <div className="form-check form-switch mb-0">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={user.status === "ACTIVE"}
                                onChange={() => toggleStatus(user)}
                              />
                              <label
                                className="form-check-label"
                                style={{
                                  fontSize: 12,
                                  color:
                                    user.status === "ACTIVE"
                                      ? "#3B6D11"
                                      : "#A32D2D",
                                }}
                              >
                                {user.status}
                              </label>
                            </div>
                          </td>
                          <td style={{ fontSize: 13, color: "#888" }}>
                            {formatDate(user.registered_on)}
                          </td>
                          <td>
                            {userDocs.length === 0 ? (
                              <span style={{ fontSize: 12, color: "#ccc" }}>
                                No docs
                              </span>
                            ) : (
                              <div className="d-flex align-items-center gap-1 flex-wrap">
                                <span
                                  className="badge"
                                  style={{
                                    background: "#E6F1FB",
                                    color: "#185FA5",
                                    fontSize: 11,
                                  }}
                                >
                                  {userDocs.length} doc
                                  {userDocs.length !== 1 ? "s" : ""}
                                </span>
                                {pendingCount > 0 && (
                                  <span
                                    className="badge"
                                    style={{
                                      background: "#FFF8E1",
                                      color: "#854F0B",
                                      fontSize: 11,
                                    }}
                                  >
                                    {pendingCount} pending
                                  </span>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="text-center pe-3">
                            <div className="d-flex gap-1 justify-content-center">
                              {userDocs.length > 0 && (
                                <button
                                  className="btn btn-sm btn-outline-secondary position-relative"
                                  onClick={() => {
                                    setSelectedUserForDocs(user);
                                    setShowUserDocsModal(true);
                                  }}
                                >
                                  📄 View Docs
                                  {pendingCount > 0 && (
                                    <span
                                      className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
                                      style={{ fontSize: 9 }}
                                    >
                                      {pendingCount}
                                    </span>
                                  )}
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ✅ ViewUserDoc — separate component */}
      {showUserDocsModal && selectedUserForDocs && (
        <ViewUserDoc
          user={selectedUserForDocs}
          docs={getDocsForUser(selectedUserForDocs.id)}
          onClose={() => {
            setShowUserDocsModal(false);
            setSelectedUserForDocs(null);
          }}
          onDocStatusUpdate={handleDocStatusUpdate}
        />
      )}

      {/* Delete Confirm Modal */}
      {showDeleteConfirm && (
        <div
          className="modal show d-block"
          style={{ background: "rgba(0,0,0,0.45)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content border-0 shadow">
              <div className="modal-body text-center py-4">
                <div style={{ fontSize: 36 }}>🗑️</div>
                <h6 className="mt-2 fw-semibold">Delete this user?</h6>
                <p className="text-muted" style={{ fontSize: 13 }}>
                  This action cannot be undone.
                </p>
                <div className="d-flex gap-2 justify-content-center mt-3">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={handleDelete}
                  >
                    Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetails;
