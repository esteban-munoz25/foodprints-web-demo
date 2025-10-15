import React from 'react';
import "Hero.css";

function NavBar() {
  return (
    <div>
        {/* Navigation Bar */}
      <div className="nav-bar">
        <div className="nav-rectangle"></div>
        <div className="nav-content">
          <div className="nav-logos">
            <div className="wfp-ribbon">
              <div className="wfp-ribbon-bg"></div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/e9067dbc711b611d07f51661761f18896ea482e9?width=122"
                alt="WFP logo"
                className="wfp-logo"
              />
            </div>
            <div className="foodprints-text">FOODPRINTS</div>
          </div>
          <div className="language-frame">
            <div className="language-toggle">
              <div className="language-label-left">Español</div>
              <div className="toggle-controls">
                <div className="toggle-background"></div>
                <div className="toggle-circle"></div>
              </div>
              <div className="language-label-right">English</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavBar