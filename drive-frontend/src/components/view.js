import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./card";
import "../css/view.css";

function View() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const response = await axios.get("http://localhost:5050/files");
        setFiles(response.data.files || []);
      } catch (err) {
        console.error("Error fetching files:", err);
        setError("❌ Could not fetch files. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchFiles();
  }, []);

  const handleDelete = async (fileName) => {
    try {
      const response = await axios.delete(`http://localhost:5050/files/${fileName}`);
      if (response.status === 200) {
        // Update UI by removing the deleted file
        setFiles((prev) => prev.filter((f) => f.name !== fileName));
      }
    } catch (err) {
      console.error("Error deleting file:", err);
      alert("❌ Could not delete file");
    }
  };

  const handleDownload = (fileName) => {
    alert(`⬇ Download "${fileName}" clicked (functionality coming soon)`);
  };

  const handlePreview = (fileName) => {
    alert(`👁 Preview "${fileName}" clicked (functionality coming soon)`);
  };

  if (loading) {
    return (
      <div className="view-container">
        <div className="loader"></div>
        <p>Loading your files...</p>
      </div>
    );
  }

  if (error) {
    return <div className="view-container error">{error}</div>;
  }

  return (
    <div className="view-container">
      <h2 className="view-title">Your Uploaded Files</h2>
      <p className="view-subtitle">
        Browse, preview, and manage your uploaded documents below.
      </p>

      {files.length === 0 ? (
        <p className="no-files">No files uploaded yet.</p>
      ) : (
        <div className="file-grid">
          {files.map((file, idx) => (
            <Card
              key={idx}
              file={file}
              onDelete={handleDelete}
              onDownload={handleDownload}
              onPreview={handlePreview}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default View;
