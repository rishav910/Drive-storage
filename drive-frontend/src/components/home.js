import React from "react";
import "../css/home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="welcome-card shadow-lg">
        <h1 className="title">Welcome to <span className="highlight">My Drive</span></h1>
        <p className="subtitle">
          Your personal cloud storage space — securely store, manage, and access your files anytime, anywhere.
        </p>
        <div className="features">
          <div className="feature-card">
            <i className="bi bi-upload feature-icon"></i>
            <h5>Upload Files</h5>
            <p>Quickly upload your important documents and media to the cloud.</p>
          </div>
          <div className="feature-card">
            <i className="bi bi-folder2-open feature-icon"></i>
            <h5>Manage Storage</h5>
            <p>Organize your files in folders and easily navigate through them.</p>
          </div>
          <div className="feature-card">
            <i className="bi bi-share feature-icon"></i>
            <h5>Share Securely</h5>
            <p>Generate shareable links and collaborate with others instantly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
