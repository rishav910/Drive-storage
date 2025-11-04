import { useState } from "react";
import axios from "axios";
import "../css/upload.css";

export default function Upload() {
  const [files, setFiles] = useState([]); // ✅ renamed from file → files (array)
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files)); // convert FileList → Array
    setMessage("");
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      setMessage("⚠️ Please select at least one file!");
      setTimeout(() => setMessage(""), 2000);
      return;
    }

    try {
      setUploading(true);

      // upload each file one by one
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        console.log("Uploading:", file.name);

        const response = await axios.post("http://localhost:5050/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        console.log("Backend response:", response.status);
      }

      setMessage("✅ All files uploaded successfully!");
    } catch (error) {
      console.error("Upload error:", error);
      setMessage("❌ File upload failed! Check console for details.");
    } finally {
      setUploading(false);
      setFiles([]); // clear selection
      setTimeout(() => setMessage(""), 5000);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-card shadow-lg">
        <h2 className="upload-title">Upload Your Files</h2>
        <p className="upload-subtitle">
          Store and manage your documents securely in{" "}
          <span className="highlight">My Drive</span>.
        </p>

        {/* File Input */}
        <div className="file-input-container">
          <input
            type="file"
            id="fileInput"
            className="file-input"
            multiple
            onChange={handleFileChange}
          />
          <label htmlFor="fileInput" className="file-label">
            <i className="bi bi-cloud-arrow-up-fill"></i>
            {files.length > 0
              ? `${files.length} file${files.length > 1 ? "s" : ""} selected`
              : "Choose files to upload"}
          </label>
        </div>

        {/* Upload Button */}
        <button
          className="btn btn-primary upload-btn"
          onClick={handleUpload}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>

        {/* Status Message */}
        {message && <div className="upload-message mt-3">{message}</div>}
      </div>
    </div>
  );
}
