import React, { useState, useEffect } from 'react';
import './Hero.css';

function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScroll = () => {
    const menuElement = document.getElementById('menu');
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewMenu = () => {
    handleScroll();
  };

  return (
    <section className="hero">
      {/* Floating decorative elements */}
      <div className="floating-elements">
        <span className="float-element element-1">☕</span>
        <span className="float-element element-2">🥐</span>
        <span className="float-element element-3">🍰</span>
        <span className="float-element element-4">✨</span>
      </div>

      <div className="hero-content" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
        <div className="hero-text">
          <div className="hero-badge">⭐ Premium Quality Coffee</div>
          <h1 className="hero-title">Welcome to Cocoa Cafe</h1>
          <p className="hero-subtitle">Experience artisan coffee & freshly baked pastries</p>
          <p className="hero-description">Handcrafted with love, served with warmth</p>
          
          <div className="trust-section">
            <div className="trust-item">
              <span className="trust-icon">👥</span>
              <span className="trust-text">1000+ Happy Customers</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">⭐</span>
              <span className="trust-text">4.9/5 Rating</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🏆</span>
              <span className="trust-text">Best Cafe 2024</span>
            </div>
          </div>

          <div className="hero-buttons">
            <button className="hero-cta primary" onClick={handleScroll}>Order Now 🛒</button>
            <button className="hero-cta secondary" onClick={handleViewMenu}>View Menu 📋</button>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="coffee-cup-container">
            <span className="hero-emoji">☕</span>
          </div>
        </div>
      </div>
      <div className="hero-overlay"></div>
    </section>
  );
}

export default Hero;
