import React from "react";
import { User, Mail, Shield, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import "../../styles/dashboard.css";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <main className="food-app-shell">
      <section className="restaurant-page">
        <div className="section-head">
          <div>
            <span className="eyebrow">Account</span>
            <h2>My Profile</h2>
          </div>
        </div>

        <div className="card-panel" style={{ maxWidth: 480, padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <div className="dash-stat-icon tone-orange" style={{ background: "var(--food-primary)" }}>
              <User size={20} />
            </div>
            <div>
              <strong style={{ display: "block", fontSize: 18 }}>{user?.name || "Guest"}</strong>
              <span style={{ color: "var(--food-muted)", fontSize: 13 }}>{user?.role || "Customer"}</span>
            </div>
          </div>

          <div className="summary-row">
            <span><Mail size={14} style={{ verticalAlign: -2, marginRight: 6 }} />Email</span>
            <strong>{user?.email || "guest@tastyroute.com"}</strong>
          </div>
          <div className="summary-row">
            <span><Shield size={14} style={{ verticalAlign: -2, marginRight: 6 }} />Role</span>
            <strong>{user?.role || "Customer"}</strong>
          </div>

          <button
            type="button"
            className="secondary-btn full-width-btn"
            onClick={handleLogout}
            style={{ marginTop: 20 }}
          >
            <LogOut size={16} style={{ marginRight: 8 }} />
            Logout
          </button>
        </div>
      </section>
    </main>
  );
};

export default Profile;
