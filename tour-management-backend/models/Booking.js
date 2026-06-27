const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tour: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour', required: true },
    date: { type: Date, required: true },
}, {
    timestamps: true // Automatically manage createdAt and updatedAt fields
});

// Optionally, you can add an index to improve query performance
bookingSchema.index({ user: 1, tour: 1 }); // Indexing user and tour for faster lookups

module.exports = mongoose.model('Booking', bookingSchema);
