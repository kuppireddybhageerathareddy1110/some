import React, { useEffect, useState } from "react";
import { getTours } from "../../api/api";

function TourList() {
  const [tours, setTours] = useState([]);
  const [error, setError] = useState(null); // Add error state
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await getTours();
        setTours(response.data);
      } catch (error) {
        console.error("Error fetching tours:", error);
        setError("Failed to fetch tours. Please try again later."); // Set error message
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
      {error ? ( // Check for error state
        <p>{error}</p>
      ) : tours.length > 0 ? (
        <ul>
          {tours.map((tour) => (
            <li key={tour._id}>
              <h3>{tour.name}</h3>
              <p>{tour.description}</p>
              <p>Price: ${tour.price}</p>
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
