const express = require("express");
const router = express.Router();
const Product = require("../models/products.model.js");
const productController = require("../controllers/product.controller.js");

// route for get the entire products
router.get("/", productController.getProducts);

// route for get a single product by id
router.get("/:id", productController.getProductById);

// route for create a new product
router.post("/", productController.createProduct);

// route for update a product by id
router.put("/:id", productController.updateProduct);

// route for delete a product by id
router.delete("/:id", productController.deleteProduct);

module.exports = router;
