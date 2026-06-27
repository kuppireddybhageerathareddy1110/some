const express = require("express");
const Tour = require("../models/Tour");
const { body, validationResult } = require("express-validator");
const router = express.Router();

// Middleware to validate tour input
const validateTourInput = [
  body("name").notEmpty().withMessage("Tour name is required"),
  body("description").optional().isString().withMessage("Description must be a string"),
  body("price").isNumeric().withMessage("Price must be a number").notEmpty().withMessage("Price is required"),
  body("date").optional().isDate().withMessage("Date must be a valid date"),
  body("location").optional().isString().withMessage("Location must be a string"),
];

// Route for getting all tours
router.get("/", async (req, res) => {
  try {
    const tours = await Tour.find();
    res.json(tours);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route for creating a new tour
router.post("/", validateTourInput, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const tour = new Tour(req.body);
    await tour.save();
    res.status(201).json(tour);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Error handling middleware (optional)
router.use((err, req, res, next) => {
  console.error(err.stack); // Log the error for debugging
  res.status(500).json({ message: "Internal server error" });
});

module.exports = router;
