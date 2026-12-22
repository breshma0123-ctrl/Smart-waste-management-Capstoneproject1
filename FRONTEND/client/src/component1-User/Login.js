
import React, { useState } from "react";
import { loginUser } from "../service/apiService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("Checking login...");

    try {
      const result = await loginUser({
        email,
        password
      });

      if (result.message === "Login successful") {
        setMessage("Login successful!");
      } else {
        setMessage(result.message || "Invalid email or password");
      }
    } catch (error) {
      setMessage("Cannot connect to backend.");
    }
  };

  return (
    <div className="login-container">
      <h2>User Login</h2>

      <form onSubmit={handleLogin}>
        <label>Email</label>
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

        <button type="submit">Login</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
