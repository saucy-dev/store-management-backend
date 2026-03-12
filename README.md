# Store Inventory Management Backend API

A production-ready RESTful backend API for managing store inventory and products, built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

---

## Table of Contents

1. [Project Introduction](#project-introduction)
2. [Technology Stack](#technology-stack)
3. [Folder Structure](#folder-structure)
4. [Installation & Setup](#installation--setup)
5. [Environment Variables](#environment-variables)
6. [API Endpoints](#api-endpoints)
7. [Example JSON Payloads](#example-json-payloads)
8. [Sample Postman Test Requests](#sample-postman-test-requests)
9. [MongoDB Example Document](#mongodb-example-document)
10. [GitHub Deployment](#github-deployment)
11. [Render Deployment](#render-deployment)
12. [Project Report Content](#project-report-content)

---

## Project Introduction

A retail business needs a backend system to manage store inventory and products. This API enables a store manager to:

- **Add** new products to the inventory
- **View** all available products
- **Update** product details
- **Delete** products from the inventory
- **Search** products by name (case-insensitive)
- **Filter** products by category

The system enforces data validation, uses proper HTTP status codes, and includes global error handling for a robust, production-ready experience.

---

## Technology Stack

| Technology | Purpose                        |
| ---------- | ------------------------------ |
| Node.js    | JavaScript runtime environment |
| Express.js | Web framework for REST APIs    |
| MongoDB    | NoSQL database                 |
| Mongoose   | MongoDB ODM for data modeling  |
| dotenv     | Environment variable management|

---

## Folder Structure

```
store-management-backend
│
├── config
│   └── db.js                   # MongoDB connection configuration
│
├── controllers
│   └── productController.js    # Business logic for all product operations
│
├── models
│   └── productModel.js         # Mongoose schema and model with validations
│
├── routes
│   └── productRoutes.js        # API route definitions
│
├── middleware
│   └── errorMiddleware.js      # Global error handling middleware
│
├── .env                        # Environment variables (not committed to Git)
├── .gitignore                  # Files/folders to exclude from Git
├── package.json                # Project metadata and dependencies
├── server.js                   # Express app entry point
└── README.md                   # Project documentation
```

### Folder Explanation

- **config/** — Contains database connection setup. `db.js` uses `mongoose.connect()` with the URI from `.env`.
- **controllers/** — Contains all the business logic. Each function handles a specific route action (create, read, update, delete, search, filter).
- **models/** — Defines the MongoDB document structure with Mongoose schemas and validations.
- **routes/** — Maps HTTP methods and paths to the corresponding controller functions.
- **middleware/** — Contains the global error handler that catches unhandled errors across the app.

---

## Installation & Setup

### Prerequisites

- **Node.js** (v14 or higher) — [Download](https://nodejs.org/)
- **MongoDB** (local installation or MongoDB Atlas account) — [Atlas](https://www.mongodb.com/cloud/atlas)
- **Postman** or any API testing tool (optional) — [Download](https://www.postman.com/)

### Steps

```bash
# 1. Clone the repository (or navigate to the project folder)
git clone https://github.com/your-username/store-management-backend.git
cd store-management-backend

# 2. Install dependencies
npm install

# 3. Create a .env file (see Environment Variables section below)
# A sample .env file is already included in the project

# 4. Start the development server
npm run dev

# OR start in production mode
npm start
```

> **Note:** `npm run dev` requires `nodemon` to be installed globally:
> ```bash
> npm install -g nodemon
> ```

---

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/store-inventory
NODE_ENV=development
```

For **MongoDB Atlas**, replace the `MONGO_URI` with your Atlas connection string:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/store-inventory?retryWrites=true&w=majority
```

---

## API Endpoints

| Method | Endpoint                          | Description                  |
| ------ | --------------------------------- | ---------------------------- |
| POST   | `/products`                       | Add a new product            |
| GET    | `/products`                       | Get all products             |
| GET    | `/products/:id`                   | Get product by ID            |
| PUT    | `/products/:id`                   | Update product details       |
| DELETE | `/products/:id`                   | Delete a product             |
| GET    | `/products/search?name=xyz`       | Search product by name       |
| GET    | `/products/category?cat=xyz`      | Filter products by category  |

### HTTP Status Codes Used

| Code | Meaning     | Usage                                 |
| ---- | ----------- | ------------------------------------- |
| 200  | OK          | Successful GET, PUT, DELETE           |
| 201  | Created     | Successful POST (new product created) |
| 400  | Bad Request | Validation error, duplicate code      |
| 404  | Not Found   | Product not found                     |
| 500  | Server Error| Unexpected server-side error          |

---

## Example JSON Payloads

### Create Product (POST /products)

**Request Body:**

```json
{
  "productName": "Wireless Bluetooth Headphones",
  "productCode": "ELEC-001",
  "category": "Electronics",
  "supplierName": "TechGear Supplies",
  "quantityInStock": 150,
  "reorderLevel": 20,
  "unitPrice": 49.99,
  "manufactureDate": "2025-06-15",
  "productType": "Non-Perishable",
  "status": "Available"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "664a1c2f9b1d4e23a8f01234",
    "productName": "Wireless Bluetooth Headphones",
    "productCode": "ELEC-001",
    "category": "Electronics",
    "supplierName": "TechGear Supplies",
    "quantityInStock": 150,
    "reorderLevel": 20,
    "unitPrice": 49.99,
    "manufactureDate": "2025-06-15T00:00:00.000Z",
    "productType": "Non-Perishable",
    "status": "Available",
    "createdAt": "2025-06-15T10:30:00.000Z",
    "updatedAt": "2025-06-15T10:30:00.000Z",
    "__v": 0
  }
}
```

### Update Product (PUT /products/:id)

**Request Body:**

```json
{
  "unitPrice": 39.99,
  "quantityInStock": 200
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "_id": "664a1c2f9b1d4e23a8f01234",
    "productName": "Wireless Bluetooth Headphones",
    "productCode": "ELEC-001",
    "category": "Electronics",
    "supplierName": "TechGear Supplies",
    "quantityInStock": 200,
    "reorderLevel": 20,
    "unitPrice": 39.99,
    "manufactureDate": "2025-06-15T00:00:00.000Z",
    "productType": "Non-Perishable",
    "status": "Available",
    "createdAt": "2025-06-15T10:30:00.000Z",
    "updatedAt": "2025-06-15T11:00:00.000Z",
    "__v": 0
  }
}
```

### Search Product (GET /products/search?name=headphones)

**Success Response (200):**

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "664a1c2f9b1d4e23a8f01234",
      "productName": "Wireless Bluetooth Headphones",
      "productCode": "ELEC-001",
      "category": "Electronics",
      "supplierName": "TechGear Supplies",
      "quantityInStock": 200,
      "reorderLevel": 20,
      "unitPrice": 39.99,
      "manufactureDate": "2025-06-15T00:00:00.000Z",
      "productType": "Non-Perishable",
      "status": "Available"
    }
  ]
}
```

### Delete Product (DELETE /products/:id)

**Success Response (200):**

```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {
    "_id": "664a1c2f9b1d4e23a8f01234",
    "productName": "Wireless Bluetooth Headphones",
    "productCode": "ELEC-001"
  }
}
```

### Error Response (404 — Product Not Found)

```json
{
  "success": false,
  "message": "Product not found"
}
```

### Error Response (400 — Validation Error)

```json
{
  "success": false,
  "message": "Product code already exists. Please use a unique product code."
}
```

---

## Sample Postman Test Requests

### 1. Create Product

```
Method: POST
URL:    http://localhost:5000/products
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "productName": "Wireless Bluetooth Headphones",
  "productCode": "ELEC-001",
  "category": "Electronics",
  "supplierName": "TechGear Supplies",
  "quantityInStock": 150,
  "reorderLevel": 20,
  "unitPrice": 49.99,
  "manufactureDate": "2025-06-15",
  "productType": "Non-Perishable",
  "status": "Available"
}
Expected: 201 Created
```

### 2. Create Another Product

```
Method: POST
URL:    http://localhost:5000/products
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "productName": "Organic Green Tea",
  "productCode": "FOOD-001",
  "category": "Food",
  "supplierName": "Herbal World Ltd.",
  "quantityInStock": 500,
  "reorderLevel": 50,
  "unitPrice": 5.99,
  "manufactureDate": "2025-08-01",
  "productType": "Perishable",
  "status": "Available"
}
Expected: 201 Created
```

### 3. Create a Third Product

```
Method: POST
URL:    http://localhost:5000/products
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "productName": "Laptop Stand",
  "productCode": "FURN-001",
  "category": "Furniture",
  "supplierName": "OfficePro Inc.",
  "quantityInStock": 75,
  "reorderLevel": 10,
  "unitPrice": 29.99,
  "manufactureDate": "2025-05-20",
  "productType": "Non-Perishable",
  "status": "Available"
}
Expected: 201 Created
```

### 4. Get All Products

```
Method: GET
URL:    http://localhost:5000/products
Expected: 200 OK — Returns array of all products
```

### 5. Get Product by ID

```
Method: GET
URL:    http://localhost:5000/products/<PRODUCT_ID>
Expected: 200 OK — Returns the single product
```

### 6. Update Product

```
Method: PUT
URL:    http://localhost:5000/products/<PRODUCT_ID>
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "unitPrice": 39.99,
  "quantityInStock": 200
}
Expected: 200 OK — Returns updated product
```

### 7. Delete Product

```
Method: DELETE
URL:    http://localhost:5000/products/<PRODUCT_ID>
Expected: 200 OK — Product deleted successfully
```

### 8. Search Product by Name

```
Method: GET
URL:    http://localhost:5000/products/search?name=laptop
Expected: 200 OK — Returns matching products (case-insensitive)
```

### 9. Filter Products by Category

```
Method: GET
URL:    http://localhost:5000/products/category?cat=Electronics
Expected: 200 OK — Returns products in the Electronics category
```

### 10. Create Product with Duplicate Code (Error Test)

```
Method: POST
URL:    http://localhost:5000/products
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "productName": "Duplicate Product",
  "productCode": "ELEC-001",
  "category": "Electronics",
  "supplierName": "Test Supplier",
  "quantityInStock": 10,
  "reorderLevel": 5,
  "unitPrice": 9.99,
  "productType": "Non-Perishable"
}
Expected: 400 Bad Request — "Product code already exists"
```

---

## MongoDB Example Document

This is how a product document is stored in MongoDB:

```json
{
  "_id": ObjectId("664a1c2f9b1d4e23a8f01234"),
  "productName": "Wireless Bluetooth Headphones",
  "productCode": "ELEC-001",
  "category": "Electronics",
  "supplierName": "TechGear Supplies",
  "quantityInStock": 150,
  "reorderLevel": 20,
  "unitPrice": 49.99,
  "manufactureDate": ISODate("2025-06-15T00:00:00.000Z"),
  "productType": "Non-Perishable",
  "status": "Available",
  "createdAt": ISODate("2025-06-15T10:30:00.000Z"),
  "updatedAt": ISODate("2025-06-15T10:30:00.000Z"),
  "__v": 0
}
```

---

## GitHub Deployment

Follow these step-by-step instructions to deploy the project to GitHub:

### Step 1: Initialize Git Repository

```bash
cd store-management-backend
git init
```

### Step 2: Add All Files

```bash
git add .
```

### Step 3: Create the First Commit

```bash
git commit -m "Initial commit: Store Inventory Management Backend API"
```

### Step 4: Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in.
2. Click the **+** icon (top-right) → **New repository**.
3. Enter repository name: `store-management-backend`.
4. Set visibility to **Public** or **Private**.
5. **Do NOT** initialize with README (we already have one).
6. Click **Create repository**.

### Step 5: Connect Local Repo to GitHub

```bash
git remote add origin https://github.com/your-username/store-management-backend.git
git branch -M main
git push -u origin main
```

### Step 6: Verify

Visit your GitHub repository URL to confirm all files are uploaded.

---

## Render Deployment

Follow these step-by-step instructions to deploy the API on Render:

### Step 1: Create a Render Account

Go to [render.com](https://render.com) and sign up (you can use your GitHub account).

### Step 2: Create a New Web Service

1. On the Render dashboard, click **New +** → **Web Service**.
2. Connect your **GitHub account** if not already connected.
3. Select the `store-management-backend` repository.

### Step 3: Configure the Web Service

| Setting         | Value                         |
| --------------- | ----------------------------- |
| Name            | store-management-backend      |
| Region          | Choose closest to your users  |
| Branch          | main                          |
| Runtime         | Node                          |
| Build Command   | `npm install`                 |
| Start Command   | `node server.js`              |
| Plan            | Free                          |

### Step 4: Set Environment Variables

In the Render dashboard, go to **Environment** and add:

| Key        | Value                                                                |
| ---------- | -------------------------------------------------------------------- |
| PORT       | 5000                                                                 |
| MONGO_URI  | `mongodb+srv://<user>:<pass>@cluster.xxxxx.mongodb.net/store-inventory` |
| NODE_ENV   | production                                                           |

> **Important:** Use your MongoDB Atlas connection string for `MONGO_URI`.  
> Make sure to whitelist `0.0.0.0/0` in MongoDB Atlas Network Access to allow Render to connect.

### Step 5: Deploy

Click **Create Web Service**. Render will automatically build and deploy the project.

### Step 6: Access the Live API

Once deployed, Render provides a live URL like:

```
https://store-management-backend.onrender.com
```

Test it:

```
GET  https://store-management-backend.onrender.com/products
POST https://store-management-backend.onrender.com/products
```

---

## Project Report Content

### 1. Project Introduction

The **Store Inventory Management Backend API** is a RESTful web service designed for retail businesses to efficiently manage their inventory. The system allows store managers to perform full CRUD operations on products, including adding, viewing, updating, and deleting inventory items. It also provides advanced search functionality by product name and category-based filtering. Built with modern web technologies and following industry best practices, this API serves as a reliable backend for any inventory management system.

### 2. Technology Stack

- **Node.js** — Server-side JavaScript runtime for building scalable network applications.
- **Express.js** — Minimal and flexible web framework that provides robust features for building RESTful APIs.
- **MongoDB** — A NoSQL document-oriented database for storing product data in a flexible, JSON-like format.
- **Mongoose** — An Object Data Modeling (ODM) library for MongoDB, providing schema-based data validation and query building.
- **dotenv** — A zero-dependency module that loads environment variables from a `.env` file.

### 3. Folder Structure Explanation

The project follows a clean **MVC (Model-View-Controller)** architecture:

- **`server.js`** — The main entry point that initializes the Express app, connects to MongoDB, registers middleware, and starts the HTTP server.
- **`config/db.js`** — Handles the MongoDB connection using Mongoose. The connection string is read from environment variables for security.
- **`models/productModel.js`** — Defines the Product schema with all required fields and validation rules (e.g., required fields, unique constraints, min/max values, enum values).
- **`controllers/productController.js`** — Contains all the business logic for each API operation. Each function uses async/await with try-catch for robust error handling.
- **`routes/productRoutes.js`** — Maps each HTTP endpoint to the corresponding controller function. Search and filter routes are defined before parameterized routes to avoid conflicts.
- **`middleware/errorMiddleware.js`** — A global error handling middleware that catches unhandled errors and returns consistent JSON error responses.

### 4. Code Snippet Highlights

#### MongoDB Connection (`config/db.js`)

```javascript
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};
```

#### Product Schema (`models/productModel.js`)

```javascript
const productSchema = new mongoose.Schema({
  productName: { type: String, required: [true, "Product name is required"] },
  productCode: { type: String, required: true, unique: true },
  category: { type: String },
  supplierName: { type: String, required: true },
  quantityInStock: { type: Number, min: [0, "Quantity cannot be negative"] },
  reorderLevel: { type: Number, min: [1, "Reorder level must be > 0"] },
  unitPrice: { type: Number, min: [0.01, "Price must be positive"] },
  manufactureDate: { type: Date },
  productType: { type: String, enum: ["Perishable", "Non-Perishable"] },
  status: { type: String, enum: ["Available", "Out of Stock"], default: "Available" }
}, { timestamps: true });
```

#### Search Controller

```javascript
const searchProductByName = async (req, res, next) => {
  try {
    const { name } = req.query;
    const products = await Product.find({
      productName: { $regex: name, $options: "i" }
    });
    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error) {
    next(error);
  }
};
```

### 5. API Endpoint Explanation

| Endpoint                          | Method | Description                                              |
| --------------------------------- | ------ | -------------------------------------------------------- |
| `/products`                       | POST   | Creates a new product. Validates all required fields.    |
| `/products`                       | GET    | Returns all products from the database.                   |
| `/products/:id`                   | GET    | Returns a single product by its MongoDB ObjectId.         |
| `/products/:id`                   | PUT    | Updates an existing product. Runs schema validators.      |
| `/products/:id`                   | DELETE | Permanently removes a product from the database.          |
| `/products/search?name=xyz`       | GET    | Performs case-insensitive regex search on product names.   |
| `/products/category?cat=xyz`      | GET    | Filters and returns products matching the given category.  |

### 6. Screenshots Placeholders

Include the following screenshots in your project report:

1. **Code Screenshots**
   - `server.js` — Express app setup
   - `productModel.js` — Mongoose schema
   - `productController.js` — Controller functions

2. **API Output Screenshots**
   - POST `/products` — Success (201)
   - GET `/products` — All products (200)
   - GET `/products/:id` — Single product (200)
   - PUT `/products/:id` — Updated product (200)
   - DELETE `/products/:id` — Deleted product (200)
   - GET `/products/search?name=laptop` — Search results (200)
   - GET `/products/category?cat=Electronics` — Category filter (200)

3. **Postman Screenshots**
   - Each request showing URL, headers, body, and response

4. **MongoDB Screenshots**
   - MongoDB Compass or Atlas showing the `products` collection
   - A sample product document in the database

5. **Render Deployment Screenshots**
   - Render dashboard showing the web service
   - Environment variables configuration
   - Successful deployment log
   - Live API response from the deployed URL

---

## License

This project is licensed under the ISC License.

---

*Built with ❤️ using Node.js, Express.js, MongoDB, and Mongoose*
