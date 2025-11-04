import pkg from "pg";
import dotenv from "dotenv"; // Package for env variables

dotenv.config(); // This adds all env variables ot "process.env" object
const { Pool } = pkg;

// Create a new connection pool
const pool = new Pool({
  connectionString: process.env.PG_URI,
  ssl: {
    rejectUnauthorized: false, // Required for Supabase SSL
  },
});

// Optional: test connection
pool.connect()
  .then(() => console.log("✅ Connected to Supabase PostgreSQL"))
  .catch((err) => console.error("❌ Database connection error:", err));

export default pool;