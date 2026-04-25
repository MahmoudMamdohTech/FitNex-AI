import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#000" stroke="#000" strokeWidth="1" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="logo-text">FitNex <span>AI</span></span>
          </Link>

          {/* Desktop Nav */}
          {!isDashboard && (
            <ul className="navbar-nav">
              <li><Link to="/#features">Features</Link></li>
              <li><Link to="/#pricing">Pricing</Link></li>
              <li><Link to="/#about">About</Link></li>
            </ul>
          )}

          {/* Actions */}
          <div className="navbar-actions">
            {user ? (
              <Link to="/dashboard" className="btn-primary">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="login-link">Login</Link>
                <Link to="/signup" className="btn-primary">Get Started</Link>
              </>
            )}
            <button className="hamburger" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`} id="mobileMenu">
        <button className="close-btn" onClick={() => setMenuOpen(false)}>&times;</button>
        {!isDashboard && (
          <>
            <Link to="/#features" onClick={() => setMenuOpen(false)}>Features</Link>
            <Link to="/#pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
            <Link to="/#about" onClick={() => setMenuOpen(false)}>About</Link>
          </>
        )}
        {user ? (
          <Link to="/dashboard" className="btn-primary" onClick={() => setMenuOpen(false)}>Dashboard</Link>
        ) : (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/signup" className="btn-primary" onClick={() => setMenuOpen(false)}>Get Started</Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
