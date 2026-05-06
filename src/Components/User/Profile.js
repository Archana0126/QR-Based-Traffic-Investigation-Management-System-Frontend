import React, { useEffect, useState } from "react";
import Footer from "../Common/Footer";
import { api } from "../../utils/api"; // ✅ import api helper

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [editData, setEditData] = useState({});
  const [editLoading, setEditLoading] = useState(false);
  const [editMsg, setEditMsg] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [pwData, setPwData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [pwLoading, setPwLoading] = useState(false);
  const [pwMsg, setPwMsg] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  // ✅ uses api.get — sends X-User-Id header automatically
  const fetchProfile = async () => {
    try {
      const response = await api.get("/api/users/user/profile");
      if (!response.ok) throw new Error("Failed to fetch user profile");
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const openEdit = () => {
    setEditData({
      fullname: user.fullname || "",
      email: user.email || "",
      mob_no: user.mob_no || user.mobNo || "",
      username: user.username || "",
    });
    setEditMsg(null);
    setShowEdit(true);
  };

  // ✅ uses api.put
  const handleEditSave = async () => {
    setEditLoading(true);
    setEditMsg(null);
    try {
      const res = await api.put("/api/users/user/profile", editData);
      if (!res.ok) throw new Error();
      await fetchProfile();
      setEditMsg({ type: "success", text: "Profile updated successfully!" });
      setTimeout(() => setShowEdit(false), 1200);
    } catch {
      setEditMsg({
        type: "error",
        text: "Failed to update profile. Please try again.",
      });
    } finally {
      setEditLoading(false);
    }
  };

  // ✅ uses api.put
  const handleChangePw = async () => {
    setPwMsg(null);
    if (
      !pwData.currentPassword ||
      !pwData.newPassword ||
      !pwData.confirmPassword
    ) {
      setPwMsg({ type: "error", text: "Please fill in all fields." });
      return;
    }
    if (pwData.newPassword !== pwData.confirmPassword) {
      setPwMsg({ type: "error", text: "New passwords do not match." });
      return;
    }
    if (pwData.newPassword.length < 6) {
      setPwMsg({
        type: "error",
        text: "Password must be at least 6 characters.",
      });
      return;
    }
    setPwLoading(true);
    try {
      const res = await api.put("/api/users/user/change-password", {
        currentPassword: pwData.currentPassword,
        newPassword: pwData.newPassword,
      });
      if (!res.ok) throw new Error(await res.text());
      setPwMsg({ type: "success", text: "Password changed successfully!" });
      setPwData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setShowPw(false), 1200);
    } catch (e) {
      setPwMsg({
        type: "error",
        text: e.message || "Current password is incorrect.",
      });
    } finally {
      setPwLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-4">Loading...</div>;
  if (!user)
    return <div className="text-center mt-4 text-danger">User not found</div>;

  const mobNo = user.mob_no || user.mobNo;
  const registeredOn = user.registeredOn || user.registered_on;

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h3 className="mb-4 text-center">👤 User Profile</h3>

        <table className="table table-bordered">
          <tbody>
            <tr>
              <th>Full Name</th>
              <td>{user.fullname}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{user.email}</td>
            </tr>
            <tr>
              <th>Mobile Number</th>
              <td>{mobNo}</td>
            </tr>
            <tr>
              <th>Role</th>
              <td>{user.role}</td>
            </tr>
            <tr>
              <th>Account Status</th>
              <td
                className={`text-${user.status === "ACTIVE" ? "success" : "danger"}`}
              >
                {user.status}
              </td>
            </tr>
            <tr>
              <th>Registered On</th>
              <td>
                {registeredOn
                  ? new Date(registeredOn).toLocaleDateString()
                  : "—"}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="text-center mt-3">
          <button className="btn btn-primary me-2" onClick={openEdit}>
            Edit Profile
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setPwMsg(null);
              setPwData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
              });
              setShowPw(true);
            }}
          >
            Change Password
          </button>
        </div>
      </div>

      {/* ── Edit Profile Modal ── */}
      {showEdit && (
        <div
          className="modal show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={(e) => e.target === e.currentTarget && setShowEdit(false)}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Profile</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEdit(false)}
                />
              </div>
              <div className="modal-body">
                {editMsg && (
                  <div
                    className={`alert alert-${editMsg.type === "success" ? "success" : "danger"} py-2`}
                  >
                    {editMsg.text}
                  </div>
                )}
                {[
                  { label: "Full Name", key: "fullname", type: "text" },
                  { label: "Email", key: "email", type: "email" },
                  { label: "Mobile Number", key: "mob_no", type: "tel" },
                  { label: "Username", key: "username", type: "text" },
                ].map(({ label, key, type }) => (
                  <div className="mb-3" key={key}>
                    <label className="form-label">{label}</label>
                    <input
                      type={type}
                      className="form-control"
                      value={editData[key] || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, [key]: e.target.value })
                      }
                    />
                  </div>
                ))}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowEdit(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleEditSave}
                  disabled={editLoading}
                >
                  {editLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Change Password Modal ── */}
      {showPw && (
        <div
          className="modal show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={(e) => e.target === e.currentTarget && setShowPw(false)}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Change Password</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowPw(false)}
                />
              </div>
              <div className="modal-body">
                {pwMsg && (
                  <div
                    className={`alert alert-${pwMsg.type === "success" ? "success" : "danger"} py-2`}
                  >
                    {pwMsg.text}
                  </div>
                )}
                <div className="mb-3">
                  <label className="form-label">Current Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={pwData.currentPassword}
                    onChange={(e) =>
                      setPwData({ ...pwData, currentPassword: e.target.value })
                    }
                    placeholder="Enter current password"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={pwData.newPassword}
                    onChange={(e) =>
                      setPwData({ ...pwData, newPassword: e.target.value })
                    }
                    placeholder="Enter new password"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Confirm New Password</label>
                  <input
                    type="password"
                    className={`form-control ${pwData.confirmPassword && pwData.confirmPassword !== pwData.newPassword ? "is-invalid" : ""}`}
                    value={pwData.confirmPassword}
                    onChange={(e) =>
                      setPwData({ ...pwData, confirmPassword: e.target.value })
                    }
                    placeholder="Re-enter new password"
                  />
                  {pwData.confirmPassword &&
                    pwData.confirmPassword !== pwData.newPassword && (
                      <div className="invalid-feedback">
                        Passwords do not match.
                      </div>
                    )}
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowPw(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleChangePw}
                  disabled={pwLoading}
                >
                  {pwLoading ? "Updating..." : "Update Password"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Profile;
