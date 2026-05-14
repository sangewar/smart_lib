import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  if (!currentUser) return null;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/books" className="navbar-brand">
          <span className="brand-icon">📚</span>
          <span className="brand-text">Smart Library</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link
            to="/books"
            className={`nav-link ${isActive('/books') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Books
          </Link>
          {currentUser.role === 'admin' && (
            <Link
              to="/add-book"
              className={`nav-link ${isActive('/add-book') ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Add Book
            </Link>
          )}
          <Link
            to="/profile"
            className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Profile
          </Link>
          <div className="nav-divider" />
          <div className="nav-user">
            <div className="user-avatar">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <span className="user-name">{currentUser.name.split(' ')[0]}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
          <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
          <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>
    </nav>
  );
}
