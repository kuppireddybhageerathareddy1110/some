const express = require('express');
const { createBooking, getUserBookings } = require('../controllers/bookingController');
const router = express.Router();
const { body, validationResult } = require('express-validator');

// Middleware to validate booking input
const validateBookingInput = [
  body('tour').notEmpty().withMessage('Tour ID is required'),
  body('date').isISO8601().toDate().withMessage('A valid date is required'),
];

// Route for creating a booking
router.post('/', validateBookingInput, createBooking);

// Route for getting all bookings for the authenticated user
router.get('/', getUserBookings);

// Error handling middleware
router.use((err, req, res, next) => {
  console.error(err.stack); // Log the error for debugging
  res.status(500).json({ message: 'Internal server error' });
});

module.exports = router;
