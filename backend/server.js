console.log("Starting server...");

const express = require("express");
const cors = require("cors");

const app = express();
// Middleware setup (CORS + JSON parsing)
app.use(cors());
app.use(express.json());

console.log("Loading routes...");

// Route setup (tasks & projects APIs)
try {
  app.use("/tasks", require("./routes/tasks"));
  app.use("/projects", require("./routes/projects"));
} catch (err) {
  console.error("ROUTE ERROR:", err);
}

// Start server on port 5000
app.listen(5000, () => {
  console.log("Server running on port 5000");
});