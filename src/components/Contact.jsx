import React, { useState, useEffect } from 'react';
import './Contact.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Contact({ userEmail = '', showToast }) {
  const [ref, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: userEmail,
    message: ''
  });

  useEffect(() => {
    if (userEmail) {
      setFormData((prev) => ({ ...prev, email: userEmail }));
    }
  }, [userEmail]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (showToast) showToast('Message sent! We will get back to you soon.', 'success');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleCopyAddress = async () => {
    const address = 'Shop No. B-1, The Malange Ground, Near Madhuram Hotel, Jakat Naka, Virar, Maharashtra, India';
    try {
      await navigator.clipboard.writeText(address);
      if (showToast) showToast('Address copied!', 'success');
    } catch (err) {
      if (showToast) showToast('Copy failed. Please copy manually.', 'error');
    }
  };

  return (
    <section className={`contact-section scroll-reveal ${isVisible ? 'visible' : ''}`} id="contact" ref={ref}>
      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Contact Information</h2>
            
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div className="info-text">
                <p>Shop No. B-1, The Malange Ground</p>
                <p>Near Madhuram Hotel, Jakat Naka</p>
                <p>Virar, Maharashtra, India</p>
                <button type="button" className="copy-btn" onClick={handleCopyAddress}>Copy Address</button>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📞</div>
              <div className="info-text">
                <p>Contact for inquiries</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">✉️</div>
              <div className="info-text">
                <p>info@cocoacafe.in</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">🕐</div>
              <div className="info-text">
                <p>Open Daily</p>
                <p>Visit us for fresh bakes and coffee</p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h2>Send us a Message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                required
              ></textarea>
              <button type="submit" className="send-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
