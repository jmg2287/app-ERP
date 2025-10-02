import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

try {
  await pool.query("SELECT NOW()");
  console.log("Connected to the database successfully.");
} catch (error) {
  console.error("Error connecting to the database:", error);
}

export default pool;
