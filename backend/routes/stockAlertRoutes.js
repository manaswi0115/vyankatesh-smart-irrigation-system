
const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const { getLowStockProducts } = require("../services/stockAlertService");

// Get Low Stock Alerts
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    const alerts = getLowStockProducts(products);

    res.status(200).json({
      success: true,
      totalAlerts: alerts.length,
      alerts: alerts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch stock alerts",
      error: error.message
    });
  }
});

module.exports = router;
