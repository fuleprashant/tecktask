import mysql from "mysql2/promise";

// Create a connection pool
export const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "123456789",
  database: "techtask",
});

// Test connection
export async function db() {
  try {
    await pool.getConnection();
    console.log("MySQL Connected!");
  } catch (err) {
    console.error("MySQL Connection Error:", err);
  }
}
