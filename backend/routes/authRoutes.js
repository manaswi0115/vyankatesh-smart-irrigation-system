
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Register first admin only
router.post("/register", async (req, res) => {
  try {
    const userCount = await User.countDocuments();

    if (userCount > 0) {
      return res.status(403).json({
        success: false,
        message: "Admin account already exists"
      });
    }

    const { username, password } = req.body;

    if (!username || !password || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Username and password (minimum 8 characters) are required"
      });
    }

    const user = await User.create({
      username,
      password,
      role: "admin"
    });

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      username: user.username
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message
    });
  }
});

// Admin Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required"
      });
    }

    const user = await User.findOne({
      username: username.toLowerCase().trim()
    });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password"
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        username: user.username,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message
    });
  }
});

module.exports = router;
