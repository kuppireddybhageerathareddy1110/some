import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: 'center', margin: '50px' }}>
      <h1>Welcome to the Tour Management System</h1>
      <p>Manage your tours and bookings easily.</p>
      <Link to="/tours" style={{ textDecoration: 'none' }}>
        <button style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007BFF',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          transition: 'background-color 0.3s ease'
        }}>
          View Tours
        </button>
      </Link>
    </div>
  );
}

export default Home;
