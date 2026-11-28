import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Map, Route, Bookmark, User as UserIcon, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useJourney } from '../../context/JourneyContext';
import './Navbar.css';

const Navbar = ({ onOpenAuth, onToggleJourney }) => {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { count } = useJourney();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <div className="brand-mark">
            <Compass className="brand-icon" size={24} />
          </div>
          <div className="brand-text">
            <span className="brand-title">KSHETRA</span>
            <span className="brand-subtitle">BHARAT TRAVEL DISCOVERY</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            <Map size={16} />
            <span>Explore India</span>
          </Link>
          <Link to="/planner" className={`nav-link ${isActive('/planner') ? 'active' : ''}`}>
            <Route size={16} />
            <span>Route Planner</span>
          </Link>
          {isAuthenticated && (
            <Link to="/saved-itineraries" className={`nav-link ${isActive('/saved-itineraries') ? 'active' : ''}`}>
              <Bookmark size={16} />
              <span>Saved Journeys</span>
            </Link>
          )}
        </nav>

        {/* Right Actions: My Journey Pill & Auth */}
        <div className="navbar-actions">
          {/* My Journey Floating Tray Button */}
          <button
            onClick={onToggleJourney}
            className={`journey-pill-btn ${count > 0 ? 'has-items' : ''}`}
            title="View selected places"
          >
            <Route size={17} />
            <span>My Journey</span>
            <span className="journey-count-badge">{count}</span>
          </button>

          {/* User Account State */}
          {isAuthenticated ? (
            <div className="user-menu-wrapper">
              <button
                className="user-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              >
                <div className="user-avatar">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="user-name">{user?.name?.split(' ')[0]}</span>
                <ChevronDown size={14} />
              </button>

              {userDropdownOpen && (
                <div className="user-dropdown-menu">
                  <div className="user-dropdown-header">
                    <p className="dropdown-user-name">{user?.name}</p>
                    <p className="dropdown-user-email">{user?.email}</p>
                  </div>
                  <hr className="dropdown-divider" />
                  <Link
                    to="/saved-itineraries"
                    className="dropdown-item"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <Bookmark size={15} />
                    <span>My Saved Routes</span>
                  </Link>
                  <button
                    className="dropdown-item logout-btn"
                    onClick={() => {
                      setUserDropdownOpen(false);
                      logout();
                    }}
                  >
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="btn-secondary auth-signin-btn" onClick={onOpenAuth}>
              <UserIcon size={16} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

