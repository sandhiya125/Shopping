import React, { useState } from "react";
import { Link } from 'react-router-dom';

import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login form submitted!");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Welcome Back!</h2>
        <p>Login to your ShoppingZone account</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">LOGIN</button>
        </form>
        <p style={{ marginTop: '15px', textAlign: 'center' }}>
  Don't have an account? <Link to="/register">Register</Link>
</p>


        <p className="register-text">
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
}

export default Login;