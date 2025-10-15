import React from 'react';
import './CTASection.css';



const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="cta-content-box">
        <h2 className="cta-title">FOLLOW ON</h2>
        
        <div className="social-icons">
          <a href="/" className="social-link" aria-label="Instagram">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/4198401f61239a76ce5cfef257df1eab91e89a5b?width=92"
              alt="Instagram"
              className="social-icon"
            />
          </a>
          <a href="/" className="social-link" aria-label="Facebook">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/7d48a273ef09e65f77d771d32f2071d0a4727dca?width=92"
              alt="Facebook"
              className="social-icon"
            />
          </a>
          <a href="/" className="social-link" aria-label="X (Twitter)">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/bc61eab5662d94f8e486402b839d07f0c603878d?width=92"
              alt="X"
              className="social-icon"
            />
          </a>
        </div>
        
        <p className="copyright-text">2025 World Food Programme</p>
      </div>
    </section>
  );
};

export default CTASection;
