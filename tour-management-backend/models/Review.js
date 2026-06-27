const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tour: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String }
}, {
    timestamps: true // Automatically manage createdAt and updatedAt fields
});

// Optionally, you can add an index to improve query performance
reviewSchema.index({ tour: 1, user: 1 }); // Indexing tour and user for faster lookups

module.exports = mongoose.model('Review', reviewSchema);
