import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import "./Hero.css";
import beansIcon from "./assets/1_Beans_icon.svg";
import amazoniaIcon from "./assets/2_Amazonia_icon.svg";
import InnovationIcon from "./assets/3_Innovation_icon.svg";
import foodIcon from "./assets/4_Food_icon.svg";
import title from "./assets/title.svg";
import { Link } from "react-router-dom";

import WhereFoodBelongsHero from "../../pages/where_food_belongs/index.jsx";
import AmazoniaHero from "../../pages/amazonia";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const tlRef = useRef(null);

  // 🟢 INTRO ANIMATION (runs once on mount)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(".frame-text", {
        scrollTrigger: {
          trigger: containerRef.current, // or '.hero-section'
          start: "top top+=50", // when top of container hits slightly below top of viewport
          end: "bottom top", // end when bottom of container hits top of viewport
          scrub: true, // smooth scroll-based animation
        },
        autoAlpha: 0,
        y: -40,
        ease: "power2.out",
      });

      // Keep hero pinned for 100vh scroll
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=250%", // 250 scroll distance
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
      });

      // --- Select elements
      const leafs = gsap.utils.toArray(".frame-leafs img:not(.leaf-b2)");
      const leafB2 = gsap.utils.toArray(".frame-leafs .leaf-b2");
      const splashes = gsap.utils.toArray(".frame-splash img");
      const clouds = gsap.utils.toArray(".frame-clouds img");
      const mountains = gsap.utils.toArray(".frame-clouds img");
      const bg = containerRef.current?.querySelector(".background-img");
      const water = containerRef.current?.querySelector(".water-img");
      const textEls = gsap.utils.toArray(".frame-text, .frame-text *");
      const icons = gsap.utils.toArray(".icons-column img");

      // --- Initial hidden state
      const entranceTargets = [
        bg,
        ...clouds,
        ...mountains,
        ...leafs,
        ...leafB2,
        ...splashes,
        ...textEls,
      ].filter(Boolean);

      // no opacity for icons at start
      const iconsOpacity = [...icons].filter(Boolean);

      gsap.set(entranceTargets, { autoAlpha: 0, y: 8 });
      gsap.set(iconsOpacity, { autoAlpha: 0 });

      // --- Entrance timeline
      const intro = gsap.timeline({ defaults: { ease: "power2.out" } });

      if (bg) intro.to(bg, { autoAlpha: 1, y: 0, duration: 0.9 });

      if (clouds.length)
        intro.to(
          clouds,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.6"
        );

      if (mountains.length)
        intro.to(
          mountains,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.7"
        );

      if (water)
        intro.to(water, { autoAlpha: 1, y: 0, duration: 0.8 }, "-=0.6");

      if (leafs.length || leafB2.length)
        intro.to(
          [...leafs, ...leafB2],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.07,
          },
          "-=0.6"
        );

      if (splashes.length)
        intro.to(
          splashes,
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.06,
          },
          "-=0.7"
        );

      if (textEls.length)
        intro.to(
          textEls,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.05,
          },
          "-=0.6"
        );

      // --- Subtle looping animations
      gsap.set([...leafs, ...leafB2], { transformOrigin: "50% 50%" });
      gsap.set(splashes, { transformOrigin: "50% 50%" });

      const leafTween = gsap.to(leafs, {
        y: (i) => (i % 2 === 0 ? -8 : -14),
        rotation: (i) => (i % 2 === 0 ? 2 : -2),
        duration: 4.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.35 },
        delay: 0.2,
      });

      const leafB2Tween = gsap.to(leafB2, {
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 0.2,
      });

      const splashTween = gsap.to(splashes, {
        y: (i) => (i % 2 === 0 ? -6 : -10),
        scale: (i) => (i % 2 === 0 ? 1.01 : 0.995),
        duration: 3.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.25 },
        delay: 0.2,
      });

      // --- Center-column arrangement for splashes at 50vh scroll
      const columnSpacingVh = 12;

      const columnTl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top+=50vh",
          end: "+=250%",
          scrub: true,
          markers: false,
          onUpdate: (self) => {
            // Pause floating animation during scroll
            if (splashTween) {
              if (self.progress > 0 && self.progress < 1) {
                splashTween.pause();
              } else {
                splashTween.resume();
              }
            }
          },
        },
      });

      // --- Animate splashes to center alignment
      splashes.forEach((el, i) => {
        const offset = (i - (splashes.length - 1) / 2) * columnSpacingVh;
        columnTl.to(
          el,
          {
            left: "50%",
            top: "50%",
            xPercent: -50,
            yPercent: -50,
            y: offset + "vh",
            zIndex: 12,
          },
          0
        );
      });

      // 🟣 Fade out splashes once they're centered
      columnTl.to(
        splashes,
        {
          autoAlpha: 0, // hides them
          duration: 0.5,
        },
        0.5 // adjust timing so it happens around the middle of scroll
      );

      // --- Fade in icons exactly as splashes reach center (mid-scroll)
      columnTl.to(
        icons,
        {
          autoAlpha: 1,
          duration: 0.8,
          ease: "power1.out",
        },
        0.5 // halfway through the scroll (when splashes are centered)
      );

      // --- Parallax background + frame-text following the cursor
      let moveBg;
      let moveText;
      let removeMouse = null;

      if (bg) {
        moveBg = gsap.to(bg, { x: 0, y: 0, duration: 0 });

        // Select your frame text element(s)
        const frameText = containerRef.current?.querySelector(".frame-text");
        if (frameText)
          moveText = gsap.to(frameText, { x: 0, y: 0, duration: 0 });

        const onMove = (e) => {
          const bounds = containerRef.current.getBoundingClientRect();
          const relX = (e.clientX - bounds.left) / bounds.width - 0.5;
          const relY = (e.clientY - bounds.top) / bounds.height - 0.5;

          // Background moves with cursor (slightly smaller movement)
          gsap.to(bg, {
            x: relX * 12,
            y: relY * 8,
            duration: 0.9,
            ease: "power3.out",
          });

          // Frame text moves towards the cursor (stronger movement)
          if (frameText) {
            gsap.to(frameText, {
              x: relX * 20, // positive multiplier => moves toward mouse
              y: relY * 15,
              duration: 0.9,
              ease: "power3.out",
            });
          }
        };

        window.addEventListener("mousemove", onMove);
        removeMouse = () => window.removeEventListener("mousemove", onMove);
      }

      // --- Cleanup
      tlRef.current = () => {
        try {
          intro.kill();
        } catch (e) {}
        try {
          leafTween.kill();
        } catch (e) {}
        try {
          leafB2Tween.kill();
        } catch (e) {}
        try {
          splashTween.kill();
        } catch (e) {}
        try {
          columnTl.kill();
        } catch (e) {}
        try {
          ScrollTrigger.getAll().forEach((t) => t.kill());
        } catch (e) {}

        if (moveBg) moveBg.kill();
        if (removeMouse) removeMouse();
      };
    }, containerRef);

    return () => {
      if (typeof tlRef.current === "function") tlRef.current();
      ctx.revert();
    };
  }, []);

  return (
    <div className="hero-section" ref={containerRef}>
      <div className="hero">
        <div className="hero-animation">
          {/* TEXT ANIMATION  */}
          <div className="frame-text">
            <h1 className="hero-title">FoodPrints</h1>
            <p className="hero-subtitle">
              Discover the journeys of food security in Latin America and the
              Caribbean
            </p>
          </div>

          {/* Icon Column Design */}
          <div className="icons-column">
            <img src={title} alt="FoodPrints Title" className="title-icon" />

            <img
              src={beansIcon}
              alt="Food Security"
              className="page-1"
              onClick={() =>
                (window.location.href =
                  "https://d11vh9fhbh2pnu.cloudfront.net/foodprints/honduras/")
              }
              style={{ cursor: "pointer" }}
            />

            <img
              src={amazoniaIcon}
              alt="Amazonia"
              className="page-2"
              onClick={() =>
                (window.location.href =
                  "https://d11vh9fhbh2pnu.cloudfront.net/foodprints/amazonia/")
              }
              style={{ cursor: "pointer" }}
            />

            <img
              src={InnovationIcon}
              alt="Innovation"
              className="page-3"
              style={{ cursor: "pointer" }}
            />

            <img
              src={foodIcon}
              alt="Food"
              className="page-4"
              style={{ cursor: "pointer" }}
            />
          </div>

          {/* Background Layer */}
          <div className="frame-background">
            <img
              className="background-img"
              src="https://api.builder.io/api/v1/image/assets/TEMP/0068635be8e60276b114e21864f054ad71ac3012?width=3695"
              alt="Hero background"
            />
          </div>

          {/* Clouds and Mountains Layer */}
          <div className="frame-clouds">
            <img
              className="cloud-a"
              src="https://api.builder.io/api/v1/image/assets/TEMP/2fb9ff2caf616f1aadda7a8bddf6f5638d4535fd?width=1158"
              alt=""
            />
            <img
              className="cloud-b"
              src="https://api.builder.io/api/v1/image/assets/TEMP/2441b1a8852f1ff715bbb4385330d6019f04b442?width=1088"
              alt=""
            />
            <img
              className="mountain-a"
              src="https://api.builder.io/api/v1/image/assets/TEMP/fd4d9ea555e0a8ab041bbda5831d5a2714f07bb8?width=835"
              alt=""
            />
            <img
              className="mountain-b"
              src="https://api.builder.io/api/v1/image/assets/TEMP/e74030b082939ae1537545f9ac16f930bf0fe272?width=835"
              alt=""
            />
          </div>

          {/* Water Layer */}
          <div className="frame-water">
            <img
              className="water-img"
              src="https://api.builder.io/api/v1/image/assets/TEMP/6410d5d240840053d1eec6169560126984d6d59c?width=2864"
              alt=""
            />
          </div>

          {/* Leafs Layer */}
          <div className="frame-leafs">
            <img
              className="leaf-a1"
              src="https://api.builder.io/api/v1/image/assets/TEMP/5e81c84e8a4845c99695a805d77f930b1ca05a40?width=427"
              alt=""
            />
            <img
              className="leaf-a2"
              src="https://api.builder.io/api/v1/image/assets/TEMP/d1fe00de86fcfaea520b14bac2d4530e8008c94f?width=511"
              alt=""
            />
            <img
              className="leaf-a3"
              src="https://api.builder.io/api/v1/image/assets/TEMP/413def8b96fb3f9a4cb73e612e3226999fb6cf5e?width=524"
              alt=""
            />
            <img
              className="leaf-b1"
              src="https://api.builder.io/api/v1/image/assets/TEMP/d83d95453f5dd484cde8726fbdde7c86762dd8c7?width=513"
              alt=""
            />
            <img
              className="leaf-b2"
              src="https://api.builder.io/api/v1/image/assets/TEMP/9004dd949e67e19687cf3e496cd28704128c1b80?width=441"
              alt=""
            />
            <img
              className="leaf-b3"
              src="https://api.builder.io/api/v1/image/assets/TEMP/b1c6689f0b2852175be54daf484cdf67f90f405f?width=574"
              alt=""
            />
          </div>

          {/* Splash Layer */}
          <div className="frame-splash">
            <img
              className="splash-1"
              src="https://api.builder.io/api/v1/image/assets/TEMP/4680f06632b944a6d7d95cdbbaa2646b89151997?width=306"
              alt=""
            />
            <img
              className="splash-2"
              src="https://api.builder.io/api/v1/image/assets/TEMP/6007dabe3b6554ffc6013b2ad67c085e4d9b9702?width=240"
              alt=""
            />
            <img
              className="splash-3"
              src="https://api.builder.io/api/v1/image/assets/TEMP/71acece2c67eba42ad6a58055494464b1ee93e89?width=274"
              alt=""
            />
            <img
              className="splash-4"
              src="https://api.builder.io/api/v1/image/assets/TEMP/1764723ec2cbf7845716b96403980baceb17159a?width=268"
              alt=""
            />
            <img
              className="splash-5"
              src="https://api.builder.io/api/v1/image/assets/TEMP/1764723ec2cbf7845716b96403980baceb17159a?width=268"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
