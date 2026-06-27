import React, { useEffect, useState } from "react";
import { getTours } from "../../api/api";

function TourList() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true); // State to manage loading
  const [error, setError] = useState(""); // State to manage error messages

  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true); // Set loading to true before fetching
      try {
        const response = await getTours();
        setTours(response.data);
      } catch (error) {
        console.error("Error fetching tours:", error);
        setError("Failed to fetch tours. Please try again later."); // Set an error message
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };
    fetchTours();
  }, []);

  if (loading) {
    return <p>Loading tours...</p>; // Show loading message
  }

  return (
    <div>
      <h2>Available Tours</h2>
      {error && <p style={{ color: "red" }}>{error}</p>} {/* Display error message if any */}
      {tours.length > 0 ? (
        <ul>
          {tours.map((tour) => (
            <li key={tour._id}>
              <h3>{tour.name}</h3>
              <p>{tour.description}</p>
              <p>Price: ${tour.price.toFixed(2)}</p> {/* Format price to two decimal places */}
              <p>Date: {new Date(tour.date).toLocaleDateString()}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No tours available at the moment.</p>
      )}
    </div>
  );
}

export default TourList;
