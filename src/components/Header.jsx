import React, { useState } from 'react';
import './Header.css';

function Header({ cartCount, onCartClick, isLoggedIn, userEmail, onLoginClick, onLogout, darkMode, onToggleDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon-wrapper">
            <span className="logo-icon">☕</span>
            <span className="logo-decoration left">✨</span>
            <span className="logo-decoration right">✨</span>
          </div>
          <div className="logo-text">
            <h1>COCOA</h1>
            <h2>CAFE</h2>
          </div>
          <p className="logo-tagline">Artisan Coffee & Pastries</p>
        </div>
        <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#menu" className="nav-link" onClick={(e) => handleScroll(e, 'menu')}>Menu</a>
          <a href="#about" className="nav-link" onClick={(e) => handleScroll(e, 'about')}>About</a>
          <a href="#contact" className="nav-link" onClick={(e) => handleScroll(e, 'contact')}>Contact</a>
        </nav>
        <button className="dark-mode-toggle" onClick={onToggleDarkMode} title="Toggle dark mode">
          {darkMode ? '☀️' : '🌙'}
        </button>
        <button className="cart-button" onClick={onCartClick}>
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
