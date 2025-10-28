import React from 'react';
import "./navBar.css";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div className="nav-bar">
      <div className="nav-rectangle"></div>
      <div className="nav-content">
        <div className="nav-logos">
          <div className="wfp-ribbon">
            <div className="wfp-ribbon-bg"></div>
            <Link to="/">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/c02c60e7f9c0481a34b465cd83d62135ce12413d?width=122"
                alt="WFP logo"
                className="wfp-logo"
              />
            </Link>
          </div>
          <div className="foodprints-text">FOODPRINTS</div>
        </div>
        <div className="nav-options">
          <svg className="volume-icon" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_584_3801)">
              <path d="M13.5678 2.41252C13.3103 2.20252 12.9328 2.24252 12.7228 2.50002C12.5128 2.75752 12.5528 3.13502 12.8103 3.34502C14.1653 4.44502 15.0278 6.12002 15.0278 8.00002C15.0278 9.88002 14.1653 11.555 12.8103 12.6575C12.5528 12.8675 12.5153 13.245 12.7228 13.5025C12.9303 13.76 13.3103 13.7975 13.5678 13.59C15.1903 12.2675 16.2278 10.255 16.2278 8.00002C16.2278 5.74502 15.1903 3.73002 13.5678 2.41252ZM12.0553 4.27502C11.7978 4.06502 11.4203 4.10502 11.2103 4.36252C11.0003 4.62002 11.0403 4.99752 11.2978 5.20752C12.1103 5.86752 12.6278 6.87252 12.6278 8.00002C12.6278 9.12752 12.1103 10.1325 11.2978 10.795C11.0403 11.005 11.0028 11.3825 11.2103 11.64C11.4178 11.8975 11.7978 11.935 12.0553 11.7275C13.1353 10.8475 13.8278 9.50502 13.8278 8.00252C13.8278 6.50002 13.1353 5.15752 12.0553 4.27752V4.27502ZM10.5428 6.13752C10.2853 5.92752 9.90783 5.96752 9.69783 6.22502C9.48783 6.48252 9.52783 6.86002 9.78533 7.07002C10.0553 7.29002 10.2278 7.62502 10.2278 8.00002C10.2278 8.37502 10.0553 8.71002 9.78533 8.93252C9.52783 9.14252 9.49033 9.52002 9.69783 9.77752C9.90533 10.035 10.2853 10.0725 10.5428 9.86502C11.0803 9.42252 11.4278 8.75252 11.4278 8.00002C11.4278 7.24752 11.0803 6.57752 10.5428 6.13752ZM2.22783 10.4H3.42783L6.78033 13.38C6.94033 13.5225 7.14533 13.6 7.35783 13.6C7.83783 13.6 8.22783 13.21 8.22783 12.73V3.27002C8.22783 2.79002 7.83783 2.40002 7.35783 2.40002C7.14533 2.40002 6.94033 2.47752 6.78033 2.62002L3.42783 5.60002H2.22783C1.56533 5.60002 1.02783 6.13752 1.02783 6.80002V9.20002C1.02783 9.86252 1.56533 10.4 2.22783 10.4Z" fill="black"/>
            </g>
            <defs>
              <clipPath id="clip0_584_3801">
                <rect width="16" height="16" fill="white" transform="translate(0.228027)"/>
              </clipPath>
            </defs>
          </svg>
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
