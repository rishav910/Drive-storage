import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div
      className="bg-dark text-white vh-100 d-flex flex-column"
      style={{
        width: isOpen ? "150px" : "60px",
        transition: "width 0.3s",
      }}
    >
      <div className="d-flex align-items-center justify-content-between p-3">
        {isOpen && <h4></h4>}
        <button
          className="btn btn-sm btn-outline-light"
          onClick={toggleSidebar}
        >
          {isOpen ? "<" : ">"}
        </button>
      </div>

      <ul className="nav flex-column mt-3">
        <li className="nav-item">
          <Link className="nav-link text-white" to="/">
            <i className="bi bi-house"></i>
            {isOpen && <span className="ms-2">Home</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/upload">
            <i className="bi bi-folder"></i>
            {isOpen && <span className="ms-2">Upload</span>}
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/view">
            <i className="bi bi-folder"></i>
            {isOpen && <span className="ms-2">View</span>}
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
