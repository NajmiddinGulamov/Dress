import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-wrap">
        <img 
          src="/hero_luxury_banner.jpg" 
          alt="Valentina Autumn Luxury Collection" 
          className="hero-bg-img"
        />
        <iframe
          className="hero-video-bg"
          src="https://www.youtube.com/embed/vVvS3d3SCpI?autoplay=1&mute=1&loop=1&playlist=vVvS3d3SCpI&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
          title="Stone Abaya Styling Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
        <div className="video-click-shield"></div>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content-container">
        <div className="hero-text-content animate-slide-up">
          <span className="hero-subtitle">Haute Couture Autumn / Winter 2026</span>
          <h1 className="hero-title">
            The Silk & <br />Wool Renaissance
          </h1>
          <p className="hero-description">
            Discover a curated curation of premium mulberry silk wraps, structured wool tailoring, and luxury calfskin accessories crafted for timeless distinction.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-primary">
              Explore Collection <ArrowRight size={16} />
            </Link>
            <Link to="/shop?category=dresses" className="btn btn-secondary hero-sec-btn">
              Shop Silk Gowns
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
