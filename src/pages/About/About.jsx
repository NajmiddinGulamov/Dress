import React, { useEffect } from 'react';
import './About.css';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page container animate-fade-in">
      <div className="about-header text-center">
        <span className="section-subtitle">Our Heritage</span>
        <h1 className="about-heading">The Atelier Story</h1>
      </div>

      {/* Story Banner Grid */}
      <div className="about-grid">
        <div className="about-col image-panel">
          <img 
            src="https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=800&auto=format&fit=crop&q=80" 
            alt="Haute Couture boutique workspace" 
            className="about-img"
            loading="lazy"
          />
        </div>

        <div className="about-col text-panel">
          <h2 className="story-title">Crafting Silhouette & Spirit</h2>
          <p className="story-p">
            Founded in Paris and operating flagships in New York and Milan, VALENTINA was established to reconcile timeless luxury with contemporary wearability. Every collection begins as a study in form, draping, and movement.
          </p>
          <p className="story-p">
            We reject the disposable nature of fast fashion. Instead, we partner with historical mills in Lyon and leather tanneries in Florence to ensure that every raw thread, zipper element, and silk panel fulfills our rigorous durability and tactile standards.
          </p>
          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-num">2018</span>
              <span className="stat-lbl">Founded</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">100%</span>
              <span className="stat-lbl">Mulberry Silk</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">NY & MI</span>
              <span className="stat-lbl">Flagships</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
