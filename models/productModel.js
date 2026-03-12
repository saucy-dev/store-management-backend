// models/productModel.js
// Mongoose schema and model definition for Product

const mongoose = require("mongoose");

/**
 * Product Schema
 * Defines the structure and validation rules for a product document
 * in the MongoDB database.
 */
const productSchema = new mongoose.Schema(
  {
    // Product Name - required field
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    // Product Code - required, must be unique
    productCode: {
      type: String,
      required: [true, "Product code is required"],
      unique: true,
      trim: true,
    },

    // Category - e.g., Electronics, Clothing, Food, Furniture
    category: {
      type: String,
      trim: true,
    },

    // Supplier Name - required field
    supplierName: {
      type: String,
      required: [true, "Supplier name is required"],
      trim: true,
    },

    // Quantity in Stock - must be a non-negative number
    quantityInStock: {
      type: Number,
      required: true,
      min: [0, "Quantity in stock cannot be negative"],
      default: 0,
    },

    // Reorder Level - must be greater than 0
    reorderLevel: {
      type: Number,
      required: true,
      min: [1, "Reorder level must be greater than 0"],
    },

    // Unit Price - must be a positive number
    unitPrice: {
      type: Number,
      required: true,
      min: [0.01, "Unit price must be a positive number"],
    },

    // Manufacture Date - date field
    manufactureDate: {
      type: Date,
    },

    // Product Type - either Perishable or Non-Perishable
    productType: {
      type: String,
      enum: {
        values: ["Perishable", "Non-Perishable"],
        message: "Product type must be either Perishable or Non-Perishable",
      },
    },

    // Status - Available or Out of Stock, default is Available
    status: {
      type: String,
      enum: {
        values: ["Available", "Out of Stock"],
        message: "Status must be either Available or Out of Stock",
      },
      default: "Available",
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Create and export the Product model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
