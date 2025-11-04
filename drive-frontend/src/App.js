import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar.js";
import Upload from "./components/upload.js";
import Navbar from "./components/navbar.js";
import Home from "./components/home.js";
import View from "./components/view.js";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1 p-3">
          <Routes>
            <Route path="/upload" element={<Upload />} />
            <Route path="/" element={<Home />} />
            <Route path="/view" element={<View />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
