// server.js
// Main entry point for the Store Inventory Management Backend API

const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorMiddleware");

// ─────────────────────────────────────────────
// Load environment variables from .env file
// ─────────────────────────────────────────────
dotenv.config();

// ─────────────────────────────────────────────
// Connect to MongoDB
// ─────────────────────────────────────────────
connectDB();

// ─────────────────────────────────────────────
// Initialize Express application
// ─────────────────────────────────────────────
const app = express();

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// ─────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Store Inventory Management API",
    version: "1.0.0",
    endpoints: {
      getAllProducts: "GET /products",
      getProductById: "GET /products/:id",
      createProduct: "POST /products",
      updateProduct: "PUT /products/:id",
      deleteProduct: "DELETE /products/:id",
      searchByName: "GET /products/search?name=xyz",
      filterByCategory: "GET /products/category?cat=xyz",
    },
  });
});

// Mount product routes at /products
app.use("/products", productRoutes);

// ─────────────────────────────────────────────
// Global Error Handling Middleware
// (must be registered AFTER all other routes)
// ─────────────────────────────────────────────
app.use(errorHandler);

// ─────────────────────────────────────────────
// Start the Server
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
});
