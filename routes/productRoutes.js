// routes/productRoutes.js
// Express router for product-related API endpoints

const express = require("express");
const router = express.Router();

// Import controller functions
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProductByName,
  filterByCategory,
} = require("../controllers/productController");

// ─────────────────────────────────────────────
// Search & Filter Routes (must be before /:id)
// ─────────────────────────────────────────────

// GET /products/search?name=xyz  →  Search products by name
router.get("/search", searchProductByName);

// GET /products/category?cat=xyz  →  Filter products by category
router.get("/category", filterByCategory);

// ─────────────────────────────────────────────
// CRUD Routes
// ─────────────────────────────────────────────

// POST /products         →  Add a new product
router.post("/", createProduct);

// GET /products           →  Get all products
router.get("/", getAllProducts);

// GET /products/:id       →  Get product by ID
router.get("/:id", getProductById);

// PUT /products/:id       →  Update product details
router.put("/:id", updateProduct);

// DELETE /products/:id    →  Delete a product
router.delete("/:id", deleteProduct);

module.exports = router;
