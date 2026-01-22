import React, { useState } from 'react';
import './Footer.css';

function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 2000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About</h4>
          <ul>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Hours</h4>
          <p>Mon - Fri: 8am - 8pm</p>
          <p>Sat - Sun: 9am - 9pm</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" className="social-icon" title="Facebook">f</a>
            <a href="#" className="social-icon" title="Instagram">📷</a>
            <a href="#" className="social-icon" title="Twitter">𝕏</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Newsletter</h4>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
          {subscribed && <p className="subscribe-success">Thanks for subscribing!</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-logo">
          <div className="footer-logo-icon">☕</div>
          <div className="footer-logo-text">
            <span className="footer-logo-main">COCOA CAFE</span>
          </div>
        </div>
        <p className="footer-copyright">© 2025 Cocoa Cafe. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
