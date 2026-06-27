const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
    const { tour, date } = req.body;

    // Validate request data
    if (!tour || !date) {
        return res.status(400).json({ message: "Tour and date are required" });
    }

    try {
        const booking = new Booking({
            user: req.user.id,
            tour,
            date
        });
        await booking.save();
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: "Failed to create booking", error: error.message });
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('tour');
        
        // Check if user has no bookings
        if (!bookings.length) {
            return res.status(404).json({ message: "No bookings found for this user" });
        }

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve bookings", error: error.message });
    }
};
