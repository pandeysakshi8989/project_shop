import { useState } from 'react';
import './Navbar.css';

function Navbar({ searchQuery, onSearchChange, cartCount, onAuthClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const productsEl = document.getElementById('products');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <a href="#home" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20 6.5V17.5L12 22L4 17.5V6.5L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M12 22V12M12 12L20 6.5M12 12L4 6.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-name">
            NexTech <span>Market</span>
          </span>
        </a>

        {/* Primary Navigation Links */}
        <nav
          className={`navbar-links ${mobileMenuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#products" onClick={closeMenu}>
            Explore Products
          </a>
          <a href="#categories" onClick={closeMenu}>
            Categories
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          {/* Mobile-only auth & search */}
          <form className="navbar-search mobile-only" onSubmit={handleSearchSubmit}>
            <input
              type="search"
              placeholder="Search software, tools..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search products"
            />
          </form>
          <div className="navbar-auth mobile-only">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                onAuthClick('Login');
                closeMenu();
              }}
            >
              Login
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onAuthClick('Sign Up');
                closeMenu();
              }}
            >
              Sign Up
            </button>
          </div>
        </nav>

        {/* Desktop Search + Actions */}
        <div className="navbar-actions">
          <form className="navbar-search desktop-only" onSubmit={handleSearchSubmit}>
            <svg
              className="search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path
                d="M20 20L16.5 16.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search products"
            />
          </form>

          <div className="navbar-auth desktop-only">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onAuthClick('Login')}
            >
              Login
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onAuthClick('Sign Up')}
            >
              Sign Up
            </button>
          </div>

          <a
            href="#products"
            className="cart-link"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6H21L19.5 14H7.5L6 6Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d="M6 6L5 3H2"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <circle cx="9" cy="19" r="1.5" fill="currentColor" />
              <circle cx="18" cy="19" r="1.5" fill="currentColor" />
            </svg>
            <span className="cart-badge">{cartCount}</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {mobileMenuOpen ? (
                <path
                  d="M6 6L18 18M6 18L18 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
