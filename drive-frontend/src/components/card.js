import React, { useState, useEffect, useRef } from "react";
import "../css/card.css";

function Card({ file, onDelete, onDownload, onPreview }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const isImage = /\.(jpg|jpeg|png|gif|webp|bmp|heic)$/i.test(file.name);
  const date = new Date(file.uploadedAt);
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const formattedDate = `${date.getDate()}-${monthNames[date.getMonth()]}-${date.getFullYear()}`;

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="file-card shadow-sm">
      {/* 3-dot menu */}
      <div className="menu-container" ref={menuRef}>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ⋮
        </button>
        {menuOpen && (
          <div className="menu-dropdown">
            {/* Here onPreview(param) calls parent's view.js to handlePreview() method defined over there */}
            {/* OnPreview() etc are passed as props from parent component view.js */}
            <button onClick={() => onPreview(file.name)}>👁 Preview</button>
            <button onClick={() => onDownload(file.name)}>⬇ Download</button>
            <button onClick={() => onDelete(file.name)}>🗑 Delete</button>
          </div>
        )}
      </div>

      {/* Thumbnail (fixed height for all files) */}
      <div className="thumbnail-container">
        {isImage ? (
          <img
            src={`${file.publicFileUrl}`}
            alt={file.name}
            className="file-thumbnail"
          />
        ) : (
          <i className="bi bi-file-earmark-text file-icon large"></i>
        )}
      </div>

      {/* Metadata */}
      <h5 className="file-name">{file.name}</h5>
      <p className="file-size">
        {(file.size / (1024 * 1024)).toFixed(2)} MB
      </p>
      <p className="file-date">Uploaded: {formattedDate}</p>

      <button
        className="btn btn-outline-primary btn-sm mt-2"
        onClick={async () => {
            try {
            const response = await fetch(file.publicFileUrl);
            const blob = await response.blob();

            // Create a temporary download link
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = file.name; // 👈 sets the downloaded filename
            document.body.appendChild(a);
            a.click();

            // Cleanup
            a.remove();
            window.URL.revokeObjectURL(url);
            } catch (err) {
            console.error("Error downloading file:", err);
            }
        }}
        >
        <i className="bi bi-download"></i> Download
        </button>
    </div>
  );
}

export default Card;
