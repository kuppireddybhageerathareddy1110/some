const Review = require('../models/Review');

exports.addReview = async (req, res) => {
    const { tour, rating, comment } = req.body;

    // Validate request data
    if (!tour || rating === undefined || !comment) {
        return res.status(400).json({ message: "Tour, rating, and comment are required" });
    }

    try {
        const review = new Review({
            user: req.user.id,
            tour,
            rating,
            comment
        });
        await review.save();
        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: "Failed to add review", error: error.message });
    }
};

exports.getTourReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ tour: req.params.tourId }).populate('user');

        // Check if there are reviews for the tour
        if (!reviews.length) {
            return res.status(404).json({ message: "No reviews found for this tour" });
        }

        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve reviews", error: error.message });
    }
};
