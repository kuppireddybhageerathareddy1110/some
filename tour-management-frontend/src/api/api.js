// Import axios once at the top
import axios from "axios";

// Define the base URL (replace with your actual backend URL if different)
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Define your API request function
export const getTours = async () => {
  try {
    const response = await api.get("/tours"); // This will call "http://localhost:5000/api/tours"
    return response.data; // Return the data directly
  } catch (error) {
    console.error("Error fetching tours:", error);
    throw error; // Re-throw the error to be handled by the calling function
  }
};
