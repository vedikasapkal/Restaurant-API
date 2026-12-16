import React, { useState } from "react";
import { ArrowRight, Mail, Lock, UtensilsCrossed } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: form.email.split("@")[0] || "Guest", email: form.email, role: "Customer" });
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

          <div className="food-illustration">🍔</div>

          <h1>Good Food, <span>Delivered Fast</span></h1>
          <p>
            Enjoy your favorite meals from the best local kitchens without leaving your home.
          </p>

          <div className="mini-feature-list">
            <span>✔ Fast delivery</span>
            <span>✔ Fresh meals</span>
            <span>✔ Easy tracking</span>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-card">
            <div className="auth-header">
              <span className="auth-tag">Welcome back</span>
              <h2>Login</h2>
              <p className="auth-subtitle">Please login to your account.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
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
                <label>Password</label>
                <div className="input-wrap">
                  <Lock size={16} />
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              <div className="auth-extra-row">
                <label className="remember-me">
                  <input type="checkbox" />
                  Remember me
                </label>
                <Link to="/register">Forgot password?</Link>
              </div>

              <button type="submit" className="primary-auth-btn">
                Login
                <ArrowRight size={18} />
              </button>

              <div className="auth-divider"><span>or continue with</span></div>

              <div className="social-auth-row">
                <button type="button" className="social-btn">Google</button>
                <button type="button" className="social-btn">Facebook</button>
              </div>
            </form>

            <div className="auth-switch">
              <span>Don't have an account?</span>
              <Link to="/register">Register</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
