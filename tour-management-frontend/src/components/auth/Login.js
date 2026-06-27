import React, { useState } from "react";
import { login } from "../../api/api"; // Ensure this is correctly pointing to your API functions

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // State to store error messages
  const [loading, setLoading] = useState(false); // State to manage loading state

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Set loading to true when submitting

    try {
      const response = await login(email, password);
      console.log("Logged in:", response.data);
      // You can also redirect or handle successful login here
      setError(""); // Clear any previous errors
    } catch (error) {
      console.error("Login error:", error);
      setError("Invalid email or password. Please try again."); // Set a user-friendly error message
    } finally {
      setLoading(false); // Set loading to false after completion
    }
  };

  return (
    <form onSubmit={handleSubmit}>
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
        {loading ? "Logging in..." : "Login"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>} {/* Display error message */}
    </form>
  );
}

export default Login;
