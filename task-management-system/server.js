require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the simple frontend from the public folder.
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Task Management API is running",
    endpoints: { tasks: "/api/tasks", stats: "/api/tasks/stats" }
  });
});

app.use("/api/tasks", taskRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  });
