import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authAPI.login({ email, password });
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.message || "Login failed");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>🎓 College Helpdesk</h2>
        <p style={{ textAlign: "center", color: "var(--gray-500)", marginBottom: "30px" }}>
          Sign in to your account
        </p>

        {error && <div className="alert alert-danger">⚠️ {error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="auth-links">
          Don't have an account? <Link to="/register">Create one now</Link>
        </div>

        <hr style={{ margin: "20px 0", borderColor: "var(--gray-200)" }} />

        <div style={{ fontSize: "12px", color: "var(--gray-500)", textAlign: "center" }}>
          <strong>Demo Credentials:</strong>
          <p>Student: student@college.com</p>
          <p>Staff: staff@college.com</p>
          <p>Password: password123</p>
        </div>
      </div>
    </div>
  );
}
