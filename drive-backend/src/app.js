import express from "express";
import cors from "cors"; // Cross origin resource sharing - backend allows frontend to share
import dotenv from "dotenv";
import pool from "./config/db.js";
import uploadRoutes from "./routes/upload.js";
import filesRoutes from "./routes/files.js";
import deletefile from "./routes/deletefile.js";

dotenv.config();

const app = express();
// Middlewares
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json()); // Allows json parsing for incoming http req
app.use("/upload", uploadRoutes);
app.use("/files", filesRoutes);
app.use("/files", deletefile);

// Test route
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ message: "Server is running!", time: result.rows[0].now });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Database test failed" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
