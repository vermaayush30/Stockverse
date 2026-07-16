import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";

import AuthContext from "../../auth/AuthContext";
import { DASHBOARD_URL } from "../../config";

const Signup = () => {
  const { signup } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signup(email, password);
      window.location.href = DASHBOARD_URL;
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-5 mb-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4 text-center">Create your Stockverse account</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
          {submitting ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <p className="text-center mt-3">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
};

export default Signup;