import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">College Helpdesk</span>
        </div>

        <div className="navbar-center">
          <span className="navbar-title">Welcome, {user?.name}!</span>
        </div>

        <div className="navbar-right">
          <div className="navbar-role">
            <span className="role-badge">{user?.role?.toUpperCase()}</span>
          </div>

          <div className="user-dropdown">
            <button
              className="dropdown-toggle"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              👤 {user?.name}
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-item disabled">
                  {user?.email}
                </div>
                <hr style={{ margin: "8px 0" }} />
                <button
                  className="dropdown-item"
                  onClick={() => {
                    navigate("/profile");
                    setShowDropdown(false);
                  }}
                >
                  Profile Settings
                </button>
                <button className="dropdown-item logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
