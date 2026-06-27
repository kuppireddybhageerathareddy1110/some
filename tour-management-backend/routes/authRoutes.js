const express = require("express");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Utility function for error handling
const handleErrorResponse = (res, error) => {
  res.status(error.status || 500).json({ error: error.message || "Server error" });
};

// Register user
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Input validation can be added here (e.g., check for empty fields)

    const user = await User.create({ username, email, password });
    res.status(201).json({ message: "User registered successfully", userId: user._id });
  } catch (error) {
    handleErrorResponse(res, error);
  }
});

// Login user
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } catch (error) {
    handleErrorResponse(res, error);
  }
});

module.exports = router;
