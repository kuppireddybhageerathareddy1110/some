import React, { useState } from "react";
import { register } from "../../api/api"; // Ensure this is correctly pointing to your API functions

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // State to store error messages
  const [loading, setLoading] = useState(false); // State to manage loading state

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Set loading to true when submitting

    try {
      const response = await register(username, email, password);
      console.log("Registered:", response.data);
      // Optionally handle successful registration (e.g., redirect or show a success message)
      setError(""); // Clear any previous errors
    } catch (error) {
      console.error("Signup error:", error);
      setError("Registration failed. Please try again."); // Set a user-friendly error message
    } finally {
      setLoading(false); // Set loading to false after completion
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required // Make the input required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required // Make the input required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required // Make the input required
      />
      <button type="submit" disabled={loading}> {/* Disable button while loading */}
        {loading ? "Signing up..." : "Signup"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>} {/* Display error message */}
    </form>
  );
}

export default Signup;
