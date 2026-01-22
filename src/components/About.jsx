import React from 'react';
import './About.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

function About() {
  const [ref, isVisible] = useScrollReveal();
  
  const handleLocationClick = () => {
    // Open Google Maps with the cafe location
    window.open('https://www.google.com/maps/search/?api=1&query=Shop+No+B-1+The+Malange+Ground+Near+Madhuram+Hotel+Jakat+Naka+Virar+Maharashtra+India', '_blank');
  };

  return (
    <section className={`about-section scroll-reveal ${isVisible ? 'visible' : ''}`} id="about" ref={ref}>
      <div className="about-container">
        <div className="about-header">
          <h2>About Cocoa Cafe</h2>
          <p className="about-subtitle">Where Every Cup Tells a Story</p>
        </div>

        <div className="about-content">
          <div className="about-story">
            <div className="story-image">☕</div>
            <h3>Our Story</h3>
            <p>
              Founded in 2020, Cocoa Cafe began with a simple dream: to create a warm, 
              welcoming space where quality coffee meets artisan pastries. Our passion for 
              exceptional ingredients and traditional baking methods has made us a beloved 
              destination for coffee lovers and food enthusiasts alike.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="card-icon"></div>
              <h4>Quality First</h4>
              <p>We source only the finest coffee beans and ingredients, ensuring every cup and bite exceeds expectations.</p>
            </div>

            <div className="about-card">
              <div className="card-icon"></div>
              <h4>Community Focused</h4>
              <p>More than a cafe, we're a gathering place where friends meet, ideas flow, and memories are made.</p>
            </div>

            <div className="about-card">
              <div className="card-icon"></div>
              <h4>Artisan Crafted</h4>
              <p>Every pastry is handmade daily by our skilled bakers using time-honored recipes and techniques.</p>
            </div>
          </div>

          <div className="about-values">
            <h3>What We Believe</h3>
            <ul>
              <li>✓ Fresh, quality ingredients in everything we make</li>
              <li>✓ Supporting local farmers and suppliers</li>
              <li>✓ Creating a welcoming atmosphere for all</li>
              <li>✓ Sustainable and eco-friendly practices</li>
              <li>✓ Treating every customer like family</li>
            </ul>
          </div>

          <div className="about-cta">
            <h3>Visit Us Today</h3>
            <p>Experience the warmth, taste the quality, and become part of our story.</p>
            <button className="visit-btn" onClick={handleLocationClick}>Find Our Location</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
