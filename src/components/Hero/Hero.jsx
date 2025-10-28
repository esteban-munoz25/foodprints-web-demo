import React from "react";
import Montana from "./assets/0_montana.png";
import Montana1 from "./assets/00_Montana.png";
import NubesBackgroundSky1 from "./assets//000_Nubes-background-sky-1.png";
import carmen from "./assets/Carmen.png";
import montana from "./assets/montana.png";
import "./style.css";

export default function Hero() {
  return (
    <div className="element-web-final">
      <div className="bottom-container">
        <div className="details">

          <div className="body-text">01100110 HONDURAS</div>

          <div className="body-text">//////////////////////</div>

          <div className="body-text">WFP</div>

          <div className="body-text">01100110</div>
        </div>
      </div>

      <div className="sky-con-nubes">
        <img
          className="element-nubes-background"
          alt="Element nubes background"
          src={NubesBackgroundSky1}
        />
      </div>

      <div className="animate-cloud-moving">
        <div className="image" />

        <div className="div" />

        <div className="image-2" />

        <div className="image-3" />
      </div>

      <div className="animate-cloud-moving-2">
        <div className="image-4" />

        <div className="image-5" />

        <div className="image-6" />

        <div className="image-7" />
      </div>

      <div className="title-container">
        <div className="titulo">
          <div className="title">Of beans and</div>

          <div className="title-2">dreams</div>
        </div>


        <div className="title-container-2">
          <p className="p">The power of local fodmarkets</p>
          <p className="body-text-2">a small bean farmer from Honduras</p>
        </div>
      </div>

      <div className="image-container">
        <img className="element-montana" alt="Element montana" src={Montana1} />

        <img
          className="element-montana-2"
          alt="Element montana"
          src={Montana}
        />

        <img className="montana" alt="Montana" src={montana} />

        <img className="carmen" alt="Carmen" src={carmen} />
      </div>
    </div>
  );
}