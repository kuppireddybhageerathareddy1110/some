const express = require('express');
const { addReview, getTourReviews } = require('../controllers/reviewController');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');

// Middleware to validate review input
const validateReviewInput = [
  body('tour').notEmpty().withMessage('Tour ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be an integer between 1 and 5'),
  body('comment').optional().isString().withMessage('Comment must be a string')
];

// Middleware to validate tour ID parameter
const validateTourId = [
  param('tourId').notEmpty().withMessage('Tour ID is required').isMongoId().withMessage('Invalid Tour ID format')
];

// Route for adding a review
router.post('/', validateReviewInput, addReview);

// Route for getting reviews for a specific tour
router.get('/:tourId', validateTourId, getTourReviews);

// Error handling middleware
router.use((err, req, res, next) => {
  console.error(err.stack); // Log the error for debugging
  res.status(500).json({ message: 'Internal server error' });
});

module.exports = router;
