import React from 'react';
import { BRANDS } from '../../data/products';
import './BrandSlider.css';

const BrandSlider = () => {
  // Duplicate brands to create seamless looping marquee scrolling effect
  const doubleBrands = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <div className="brand-slider-section">
      <div className="container brand-slider-intro">
        <span className="section-subtitle">Luxury Partnerships</span>
        <h2 className="brand-slider-heading">Curated Brand Houses</h2>
      </div>

      <div className="brand-slider-viewport">
        <div className="brand-slider-track">
          {doubleBrands.map((brand, idx) => (
            <div key={idx} className="brand-slide-item">
              <span className="brand-slide-logo">{brand.logo}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandSlider;
