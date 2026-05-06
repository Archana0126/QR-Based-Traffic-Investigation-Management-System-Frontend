import React from "react";
import Footer from "../Common/Footer";

export default function UserHelpAndSupport() {
  return (
    <>
    <div className="container mt-1">
      <h2 className="text-center mb-4">User Help & Support</h2>

      {/* Step 1 */}
      <div className="card mb-3 shadow">
        <div className="card-header bg-primary text-white">
          Step 1: Upload Documents
        </div>
        <div className="card-body">
          <p>
            Login to your account and go to <strong>Upload Document</strong>.
            Upload required government documents such as RC, License, or ID
            proof.
          </p>
          <p className="text-muted">
            Status will be shown as <strong>Pending Verification</strong>.
          </p>
        </div>
      </div>

      {/* Step 2 */}
      <div className="card mb-3 shadow">
        <div className="card-header bg-warning text-dark">
          Step 2: Government Verification
        </div>
        <div className="card-body">
          <p>
            Admin (Government Authority) will review your uploaded documents.
          </p>
          <ul>
            <li>If documents are correct → Approved</li>
            <li>If documents are incorrect → Rejected</li>
          </ul>
        </div>
      </div>

      {/* Step 3 */}
      <div className="card mb-3 shadow">
        <div className="card-header bg-success text-white">
          Step 3: QR Code Generation
        </div>
        <div className="card-body">
          <p>
            After successful verification, a <strong>QR Code</strong> is
            generated automatically based on your verified documents.
          </p>
          <p>The QR code contains registered vehicle and owner details.</p>
        </div>
      </div>

      {/* Step 4 */}
      <div className="card mb-3 shadow">
        <div className="card-header bg-info text-white">
          Step 4: View QR Code in User Portal
        </div>
        <div className="card-body">
          <p>
            Go to <strong>My QR Code</strong> section in the user portal.
          </p>
          <p>You can view and download your QR code only after approval.</p>
        </div>
      </div>

      {/* Step 5 */}
      <div className="card mb-3 shadow">
        <div className="card-header bg-secondary text-white">
          Step 5: Register Vehicle
        </div>
        <div className="card-body">
          <p>
            Use <strong>Register Vehicle</strong> option to add your vehicle
            details.
          </p>
          <p>
            All registered vehicles will be visible in{" "}
            <strong>My Vehicles</strong> section.
          </p>
        </div>
      </div>

      {/* Status Info */}
      <div className="card mb-3 shadow">
        <div className="card-header bg-dark text-white">
          Document Status Meaning
        </div>
        <div className="card-body">
          <ul>
            <li>
              <strong>Pending:</strong> Waiting for admin verification
            </li>
            <li>
              <strong>Approved:</strong> Document verified & QR generated
            </li>
            <li>
              <strong>Rejected:</strong> Upload correct document again
            </li>
          </ul>
        </div>
      </div>

      {/* Support Note */}
      <div className="alert alert-info text-center mt-3">
        For any issues, please contact our Help Desk or Admin Office at <br />
        <strong>support@smartinvestigationsystem.com</strong>
      </div>
    
    </div>
    <Footer/>
   </> 
  );
}
