import React, { useState } from 'react';
import { addTour } from '../../services/tourService';

const AddTour = () => {
    const [tour, setTour] = useState({
        name: '',
        location: '',
        price: '',
        description: '',
        date: ''
    });
    const [error, setError] = useState(''); // State to manage error messages
    const [loading, setLoading] = useState(false); // State to manage loading

    const handleChange = (e) => {
        setTour({ ...tour, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Set loading to true when form is submitted
        setError(''); // Reset error state

        // Validate price input to ensure it's a valid number
        if (isNaN(tour.price) || parseFloat(tour.price) <= 0) {
            setError('Price must be a positive number.');
            setLoading(false);
            return;
        }

        try {
            await addTour(tour);
            setTour({ name: '', location: '', price: '', description: '', date: '' }); // Reset form
        } catch (error) {
            setError('Failed to add tour. Please try again.'); // Set error message if API call fails
        } finally {
            setLoading(false); // Reset loading state
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add New Tour</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>} {/* Display error message if any */}
            <input
                name="name"
                placeholder="Name"
                value={tour.name}
                onChange={handleChange}
                required
            />
            <input
                name="location"
                placeholder="Location"
                value={tour.location}
                onChange={handleChange}
                required
            />
            <input
                name="price"
                placeholder="Price"
                value={tour.price}
                onChange={handleChange}
                required
                type="number" // Use type number for price input
                min="0" // Ensure the price cannot be negative
            />
            <input
                name="description"
                placeholder="Description"
                value={tour.description}
                onChange={handleChange}
                required
            />
            <input
                name="date"
                type="date"
                value={tour.date}
                onChange={handleChange}
                required
            />
            <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Tour'}</button> {/* Show loading state */}
        </form>
    );
};

export default AddTour;
