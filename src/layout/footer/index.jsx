import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <nav className="footer-nav">
            <a href="/" className="footer-link">Default link</a>
            <a href="/" className="footer-link">Default link</a>
            <a href="/" className="footer-link">Default link</a>
            <a href="/" className="footer-link">Default link</a>
          </nav>
          
          <div className="footer-logo">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/e8376de6f48af892d5a1518164e514e6cccbe106?width=346"
              alt="WFP World Food Programme"
              className="wfp-footer-logo"
            />
          </div>
        </div>
        
        <div className="footer-divider"></div>
        
        <div className="footer-bottom">
          <p className="copyright">2023 © World Food Programme</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
