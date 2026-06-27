import React, { useState } from "react";
import { toast } from "react-toastify";
import "./Login.css";

const Login = ({ setToken, url }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loginAdmin = async () => {
    const res = await fetch(`${url}/api/admin/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.success) {
      setToken(data.token);
      toast.success("Login Successful!");
    } else {
      toast.error(data.message);
    }
  };

  return (
    <div className="login-container">
      <h2>Admin Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div className="password-field">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <span
          className="toggle-eye"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "👁️" : "👁️‍🗨️"}
        </span>
      </div>

      <button onClick={loginAdmin}>Login</button>
    </div>
  );
};

export default Login;
