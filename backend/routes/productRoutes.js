
const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// GET - All Products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Add Product
router.post("/", async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();

    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// PUT - Update Product
router.put("/:id", async (req, res) => {
  try {
    const { name, category, price, quantity, unit, minStock } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, category, price, quantity, unit, minStock },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      message: "Product updated successfully",
      product: updatedProduct
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


// DELETE - Product
router.delete("/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// UPDATE PRODUCT STOCK
router.put("/:id/stock", async (req, res) => {
  try {
    const { type, quantity } = req.body;

    if (!["in", "out"].includes(type) || !Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({
        message: "Invalid stock details"
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (type === "out" && product.quantity < quantity) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    product.quantity += type === "in" ? quantity : -quantity;

    await product.save();

    res.json({
      message: "Stock updated successfully",
      product
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


console.log("Product Router Loaded:", typeof router);
module.exports = router;
