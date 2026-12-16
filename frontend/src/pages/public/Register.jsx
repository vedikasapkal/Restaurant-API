import React, { useState } from "react";
import { ArrowRight, User, Mail, Phone, Lock, UtensilsCrossed, Briefcase } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "Customer",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    login({ name: form.name, email: form.email, role: form.role });
    navigate("/dashboard");
  };

  return (
    <section className="auth-page-shell">
      <div className="auth-layout">
        <div className="auth-visual-panel">
          <div className="brand-badge">
            <div className="mini-logo"><UtensilsCrossed size={20} /></div>
            <div>
              <strong>TastyRoute</strong>
              <small>Good Food • Better Mood</small>
            </div>
          </div>

          <div className="food-illustration">🍽️</div>

          <h1>Fresh Meals, <span>Right At Doorstep</span></h1>
          <p>
            Create your account and enjoy exclusive deals, quick ordering, and track-your-food convenience.
          </p>

          <div className="mini-feature-list">
            <span>✔ Curated restaurants</span>
            <span>✔ Daily offers</span>
            <span>✔ Secure checkout</span>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-card">
            <div className="auth-header">
              <span className="auth-tag">Join us</span>
              <h2>Register</h2>
              <p className="auth-subtitle">Create your account to get started.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="input-field">
                <label>Full Name</label>
                <div className="input-wrap">
                  <User size={16} />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div className="input-field">
                <label>Email or Phone Number</label>
                <div className="input-wrap">
                  <Mail size={16} />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="input-field">
                <label>Phone Number</label>
                <div className="input-wrap">
                  <Phone size={16} />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              <div className="input-field">
                <label>Password</label>
                <div className="input-wrap">
                  <Lock size={16} />
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    minLength="6"
                    required
                  />
                </div>
              </div>

              <div className="input-field">
                <label>Confirm Password</label>
                <div className="input-wrap">
                  <Lock size={16} />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    minLength="6"
                    required
                  />
                </div>
              </div>

              <div className="input-field">
                <label>Role</label>
                <div className="input-wrap">
                  <Briefcase size={16} />
                  <select name="role" value={form.role} onChange={handleChange}>
                    <option>Customer</option>
                    <option>Staff</option>
                    <option>Admin</option>
                  </select>
                </div>
              </div>

              {error && <div className="form-error">{error}</div>}

              <button type="submit" className="primary-auth-btn">
                Register
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="auth-switch">
              <span>Already have an account?</span>
              <Link to="/login">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
