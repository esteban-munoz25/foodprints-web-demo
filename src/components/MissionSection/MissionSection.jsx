import React from 'react';
import './MissionSection.css';

const MissionSection = () => {
  return (
    <section className="mission-section">
      <div className="mission-container">
        <div className="mission-content">
          <div className="mission-header">
            <h2 className="mission-title">
              <span className="title-highlight">FEEDING FUTURES,</span>
              <br />
              A GLOBAL MISSION
            </h2>
          </div>
          <p className="mission-description">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
        </div>
        <div className="mission-images">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/7fa5defc44821f209a498358955a358b5cd2c2f0?width=708"
            alt="Community work with fresh produce"
            className="mission-image-primary"
          />
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/e5abcd8d2a61b26287a1cf1674a4c40377b74bf4?width=750"
            alt="Educational materials about global food programs"
            className="mission-image-secondary"
          />
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
