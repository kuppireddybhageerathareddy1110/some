import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tours';

/**
 * Fetch all tours from the API.
 * @returns {Promise<Array>} The list of tours.
 */
export const fetchTours = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Error fetching tours:", error);
        throw error; // Rethrow the error for further handling if needed
    }
};

/**
 * Add a new tour to the API.
 * @param {Object} tourData - The data for the new tour.
 * @returns {Promise<Object>} The added tour.
 */
export const addTour = async (tourData) => {
    try {
        const response = await axios.post(API_URL, tourData);
        return response.data;
    } catch (error) {
        console.error("Error adding tour:", error);
        throw error; // Rethrow the error for further handling if needed
    }
};

/**
 * Delete a tour by ID.
 * @param {string} id - The ID of the tour to delete.
 * @returns {Promise<void>}
 */
export const deleteTour = async (id) => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
        console.error("Error deleting tour:", error);
        throw error; // Rethrow the error for further handling if needed
    }
};
