import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './BarStatsSection.css';

gsap.registerPlugin(ScrollTrigger);

const BarStatsSection = () => {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const progressBar = progressBarRef.current;
    
    gsap.fromTo(
      progressBar,
      { width: '0%' },
      {
        width: '51.68%',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section className="bar-stats-section" ref={sectionRef}>
      <div className="bar-stats-container">
        <div className="bar-stats-header">
          <h2 className="region-title">
            MIDDLE, EAST, NORTHERN, AFRICA AND EASTERN EUROPE
          </h2>
          <div className="spacer"></div>
          <div className="progress-bar-wrapper">
            <div className="progress-bar-bg"></div>
            <div className="progress-bar-fill" ref={progressBarRef}></div>
          </div>
        </div>
        
        <div className="stats-details">
          <div className="stat-item">
            <div className="stat-label">Total requirements</div>
            <div className="stat-value">US$ 2.825 M</div>
          </div>
          
          <div className="stats-right">
            <div className="stat-item">
              <div className="stat-label">Funding secured</div>
              <div className="stat-value">US$ 1.500 M</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-label">Pending approvals</div>
              <div className="stat-value">US$ 1.325 M</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BarStatsSection;
