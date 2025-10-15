import React from 'react';
import './Hero.css';
// Import images with fallback for development
// import heroBackground from '../../assets/hero-background.jpg';
// import wfpLogo from '../../assets/wfp-logo.png';

const Hero = () => {
  return (
    <div className="hero">
      

      {/* Hero Content */}
      <div className="hero-content">
        <div className="hero-text-container">
          <h1 className="hero-title">CARMEN</h1>
          <p className="hero-subtitle">A small-scale bean farmer in Catacamas, Honduras</p>
          <button className="hero-button">
            <span className="button-text">Button</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
