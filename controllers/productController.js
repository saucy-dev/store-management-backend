// controllers/productController.js
// Controller functions for handling product-related API requests

const Product = require("../models/productModel");

// ─────────────────────────────────────────────
// @desc    Create a new product
// @route   POST /products
// @access  Public
// ─────────────────────────────────────────────
const createProduct = async (req, res, next) => {
  try {
    const {
      productName,
      productCode,
      category,
      supplierName,
      quantityInStock,
      reorderLevel,
      unitPrice,
      manufactureDate,
      productType,
      status,
    } = req.body;

    // Create the product document in the database
    const product = await Product.create({
      productName,
      productCode,
      category,
      supplierName,
      quantityInStock,
      reorderLevel,
      unitPrice,
      manufactureDate,
      productType,
      status,
    });

    // Respond with 201 Created
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    // Handle duplicate key error (e.g., duplicate productCode)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Product code already exists. Please use a unique product code.",
      });
    }
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    next(error); // Forward to global error handler
  }
};

// ─────────────────────────────────────────────
// @desc    Get all products
// @route   GET /products
// @access  Public
// ─────────────────────────────────────────────
const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Get a single product by ID
// @route   GET /products/:id
// @access  Public
// ─────────────────────────────────────────────
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    // If no product found with that ID
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Update a product by ID
// @route   PUT /products/:id
// @access  Public
// ─────────────────────────────────────────────
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Return the updated document
      runValidators: true, // Run schema validators on update
    });

    // If no product found with that ID
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    // Handle duplicate key error on update
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Product code already exists. Please use a unique product code.",
      });
    }
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    // Handle invalid ObjectId format
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Delete a product by ID
// @route   DELETE /products/:id
// @access  Public
// ─────────────────────────────────────────────
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    // If no product found with that ID
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: product,
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Search products by name (case-insensitive)
// @route   GET /products/search?name=xyz
// @access  Public
// ─────────────────────────────────────────────
const searchProductByName = async (req, res, next) => {
  try {
    const { name } = req.query;

    // Validate that a search term was provided
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Please provide a product name to search",
      });
    }

    // Perform case-insensitive regex search on productName
    const products = await Product.find({
      productName: { $regex: name, $options: "i" },
    });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// @desc    Filter products by category
// @route   GET /products/category?cat=xyz
// @access  Public
// ─────────────────────────────────────────────
const filterByCategory = async (req, res, next) => {
  try {
    const { cat } = req.query;

    // Validate that a category was provided
    if (!cat) {
      return res.status(400).json({
        success: false,
        message: "Please provide a category to filter",
      });
    }

    // Find products matching the category (case-insensitive)
    const products = await Product.find({
      category: { $regex: `^${cat}$`, $options: "i" },
    });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// Export all controller functions
module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProductByName,
  filterByCategory,
};
