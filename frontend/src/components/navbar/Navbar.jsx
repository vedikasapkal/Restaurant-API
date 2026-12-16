import React, { useState } from "react";
import {
  Bell,
  Menu,
  Search,
  ShoppingBag,
  UtensilsCrossed,
  X,
  LogOut,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import "../../styles/navbar.css";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMobileOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  const userInitial = (user?.name || user?.email || "U").trim().charAt(0).toUpperCase();

  return (
    <header className="navbar-shell">
      <div className="navbar-container container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <div className="brand-icon">
            <UtensilsCrossed size={20} />
          </div>
          <div className="brand-copy">
            <strong>TastyRoute</strong>
            <small>Good Food • Better Mood</small>
          </div>
        </Link>

        <nav className={`navbar-nav ${mobileOpen ? "nav-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/menu" onClick={closeMenu}>Restaurants</NavLink>
          <NavLink to="/offers" onClick={closeMenu}>Offers</NavLink>
          <NavLink to="/track-order" onClick={closeMenu}>Track Order</NavLink>
          {isAuthenticated && (
            <NavLink to="/dashboard" onClick={closeMenu}>Dashboard</NavLink>
          )}

          {!isAuthenticated ? (
            <div className="mobile-auth-row">
              <Link to="/login" onClick={closeMenu}>Login</Link>
            </div>
          ) : (
            <div className="mobile-auth-row">
              <Link to="/dashboard" className="user-avatar" onClick={closeMenu} aria-label="Open dashboard">
                {userInitial}
              </Link>
              <button type="button" onClick={handleLogout}>Logout</button>
            </div>
          )}
        </nav>

        <div className="navbar-tools">
          <button className="tool-button" type="button" aria-label="Search">
            <Search size={17} />
          </button>

          <Link to="/cart" className="tool-button cart-button" aria-label="Cart">
            <ShoppingBag size={17} />
            {itemCount > 0 && <span>{itemCount}</span>}
          </Link>

          <button className="tool-button" type="button" aria-label="Notifications">
            <Bell size={17} />
          </button>

          {!isAuthenticated ? (
            <Link to="/login" className="login-btn">Login</Link>
          ) : (
            <>
              <Link to="/dashboard" className="user-avatar" aria-label="Open dashboard">
                {userInitial}
              </Link>
              <button type="button" className="logout-btn" onClick={handleLogout}>
                <LogOut size={14} style={{ marginRight: 6, verticalAlign: -2 }} />
                Logout
              </button>
            </>
          )}

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
