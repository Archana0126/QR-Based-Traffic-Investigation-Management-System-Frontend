import React, { useState } from "react";
import Footer from "../Common/Footer";
import { api } from "../../utils/api"; // ✅ import api helper

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

const UploadDocuments = () => {
  const [documents, setDocuments] = useState({
    drivingLicense: null,
    vehicleRC: null,
    insurance: null,
    puc: null,
  });

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (file && file.size > MAX_SIZE) {
      alert(`${name} file must be less than 5MB`);
      e.target.value = "";
      return;
    }
    setDocuments((prev) => ({ ...prev, [name]: file }));
  };

  const isFormValid =
    documents.drivingLicense &&
    documents.vehicleRC &&
    documents.insurance &&
    documents.puc;

  // ✅ uses api.upload — sends X-User-Id header automatically
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) {
      alert("Please upload all required documents");
      return;
    }

    const formData = new FormData();
    formData.append("drivingLicense", documents.drivingLicense);
    formData.append("vehicleRC", documents.vehicleRC);
    formData.append("insurance", documents.insurance);
    formData.append("puc", documents.puc);

    try {
      const response = await api.upload(
        "/api/users/documents/upload",
        formData,
      );
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Upload failed");
        return;
      }

      alert(data.message || "Documents uploaded successfully");
    } catch (error) {
      console.error(error);
      alert("Upload failed. Please try again.");
    }
  };

  return (
    <div className="container mt-0">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="mb-2">📂 Upload Mandatory Documents</h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">
                Driving License <span className="text-danger">*</span>
              </label>
              <input
                type="file"
                name="drivingLicense"
                className="form-control"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Vehicle RC <span className="text-danger">*</span>
              </label>
              <input
                type="file"
                name="vehicleRC"
                className="form-control"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Insurance <span className="text-danger">*</span>
              </label>
              <input
                type="file"
                name="insurance"
                className="form-control"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                PUC Certificate <span className="text-danger">*</span>
              </label>
              <input
                type="file"
                name="puc"
                className="form-control"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={!isFormValid}
            >
              Upload Documents
            </button>

            {!isFormValid && (
              <small className="text-muted d-block text-center mt-2">
                Please upload all required documents to enable upload
              </small>
            )}
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UploadDocuments;
