const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true }, // Added trim to remove whitespace
  description: { type: String, trim: true }, // Trim to clean up any unnecessary whitespace
  price: { type: Number, required: true, min: 0 }, // Ensure price is a positive number
  date: { type: Date, required: true }, // Make date required, if necessary
  location: { type: String, required: true, trim: true }, // Make location required
}, {
  timestamps: true // Automatically manage createdAt and updatedAt fields
});

// Optionally, you can add indexing for faster queries
tourSchema.index({ name: 1, location: 1 }); // Indexing name and location

module.exports = mongoose.model("Tour", tourSchema);
