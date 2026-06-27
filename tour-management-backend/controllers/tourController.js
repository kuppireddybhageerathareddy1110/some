const Tour = require('../models/Tour');

exports.createTour = async (req, res) => {
    // Validate required fields (adjust based on your schema)
    const { name, description, price } = req.body;
    if (!name || !description || price === undefined) {
        return res.status(400).json({ message: "Name, description, and price are required" });
    }

    try {
        const tour = new Tour(req.body);
        await tour.save();
        res.status(201).json(tour);
    } catch (error) {
        res.status(500).json({ message: "Failed to create tour", error: error.message });
    }
};

exports.getTours = async (req, res) => {
    try {
        const tours = await Tour.find();
        res.status(200).json(tours);
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve tours", error: error.message });
    }
};

exports.deleteTour = async (req, res) => {
    try {
        const tour = await Tour.findByIdAndDelete(req.params.id);
        if (!tour) {
            return res.status(404).json({ message: "Tour not found" });
        }
        res.json({ message: "Tour deleted" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete tour", error: error.message });
    }
};
