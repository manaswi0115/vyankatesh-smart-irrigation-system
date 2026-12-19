
const express = require("express");
const router = express.Router();

const Sale = require("../models/Sale");
const Product = require("../models/Product");

// GET: Fetch all sales
router.get("/", async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalSales: sales.length,
      sales
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch sales",
      error: error.message
    });
  }
});

// POST: Create a new sale
router.post("/", async (req, res) => {
  try {
    const { customer, mobile, items } = req.body;

    if (!customer || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Customer name and sale items are required"
      });
    }

    const saleItems = [];
    let totalAmount = 0;

    // Validate all items and stock before changing inventory
    for (const item of items) {
      const { product, quantity, price } = item;

      if (
        !product ||
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        !Number.isFinite(price) ||
        price < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product, quantity or price"
        });
      }

      const productData = await Product.findById(product);

      if (!productData) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      if (productData.quantity < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${productData.name}`
        });
      }

      saleItems.push({
        product: productData._id,
        productName: productData.name,
        quantity,
        price,
        unit: productData.unit
      });

      totalAmount += quantity * price;
    }

    // Save sale
    const newSale = await Sale.create({
      customer,
      mobile,
      items: saleItems,
      totalAmount
    });

    // Reduce product stock
    for (const item of saleItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { quantity: -item.quantity }
      });
    }

    res.status(201).json({
      success: true,
      message: "Sale saved successfully",
      sale: newSale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to save sale",
      error: error.message
    });
  }
});

module.exports = router;
