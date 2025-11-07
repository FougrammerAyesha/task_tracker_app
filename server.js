import express from "express";
import dotenv from "dotenv";
import pkg from "pg";

const { Pool } = pkg;

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
app.use(express.json());
app.use(express.static("public"));

// Create PostgreSQL connection pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Test connection when server starts
pool.connect()
  .then(() => console.log("✅ Connected to PostgreSQL successfully"))
  .catch(err => console.error("❌ PostgreSQL connection error:", err.message));

// ROUTES
// Basic route
app.get("/", (req, res) => {
  res.send("Task Tracker backend is running 🚀");
});

// Database test route
app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "✅ Connected to PostgreSQL successfully!",
      server_time: result.rows[0],
    });
  } catch (err) {
    console.error("Database connection error:", err);
    res.status(500).json({ error: "❌ Failed to connect to database" });
  }
});

app.post("/api/tasks", async (req, res) => {
    const {title, description} = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *", [title, description]
        );
        res.status(201).json(result.rows[0]);
    } catch(err){
        console.error("Error adding task:", err);
        res.status(500).json({ error: "Failed to add task" });
    }
});

app.get("/api/tasks", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM tasks ORDER BY id DESC"); 
        res.json(result.rows);
    } catch(err) {
        console.error("Error fetching tasks:", err);
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
});

app.delete("/api/tasks/:id", async (req, res) => {
    const {id} = req.params;
    try {
        await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        console.error("Error deleting task:", err);
        res.status(500).json({ error: "Failed to delete task" });
    }
});


// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});