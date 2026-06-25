const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const todoListRoutes = require("./routes/todoListRoutes");
const todoRoutes = require("./routes/todoRoutes");
dotenv.config();
connectDB();
const app= express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/todoLists", todoListRoutes);
app.use("/api/todos", todoRoutes);
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Todo App Backend  Running... ");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});