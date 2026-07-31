import React from 'react';
import './Preloader.css';

const Preloader = () => {
  return (
    <div className="preloader-overlay">
      <div className="preloader-content">
        <h1 className="preloader-logo">VALENTINA</h1>
        <div className="preloader-line-container">
          <div className="preloader-line"></div>
        </div>
        <p className="preloader-text">Loading Atelier Collections...</p>
      </div>
    </div>
  );
};

export default Preloader;
