import React, { useRef } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../css/Upload.css"
export default function Upload({ onLogout, onNavigate, activePage }) {
  const fileInputRef = useRef(null);

  const handleBoxClick = () => {
    fileInputRef.current.click(); // opens file dialog
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />

      <div className="main-content">
        <Navbar onLogout={onLogout} onNavigate={onNavigate} />

        <div className="upload-wrapper">
          <h2 className="upload-title">Uploads your Files</h2>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
          />

          {/* Upload Box */}
          <div className="upload-box" onClick={handleBoxClick}>
            <i className="fa-solid fa-cloud-arrow-up upload-icon"></i>
            <p className="upload-text">Drag and Drop to Upload</p>
            <span className="upload-subtext">or browse</span>
          </div>

          <button className="upload-btn">Upload</button>
        </div>
      </div>
    </div>
  );
}
