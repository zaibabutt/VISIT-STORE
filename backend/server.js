
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const connectDB = require("./config/db");
connectDB();

const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");

app.use(cors());
app.use(express.json());

// Product Routes
app.use("/api/products", productRoutes);

// Authentication Routes
app.use("/api/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Awan Eye Vision Backend is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
