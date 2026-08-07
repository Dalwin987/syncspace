// App.jsx
import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import "./App.css";

export default function App() {
  const [showVideo, setShowVideo] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showCoordinator, setShowCoordinator] = useState(false);

  const landingRef = useRef(null);
  const buttonRef = useRef(null);
  const blastRef = useRef(null);
  const glowRef = useRef(null);
  const crackerContainerRef = useRef(null);
  const videoRef = useRef(null);
  const videoWrapperRef = useRef(null);

  // Create cracker particles
  useEffect(() => {
    if (!crackerContainerRef.current) return;

    const container = crackerContainerRef.current;

    for (let i = 0; i < 60; i++) {
      const particle = document.createElement("div");
      particle.className = "cracker-particle";
      particle.style.setProperty("--i", i);
      container.appendChild(particle);
    }
  }, []);

  // Fullscreen
  const handleVideoFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    if (showVideo) {
      setTimeout(() => {
        handleVideoFullscreen();
      }, 600);
    }
  }, [showVideo]);

  // Main Button Animation
  const handleClick = () => {
    const particles = document.querySelectorAll(".cracker-particle");
    const button = buttonRef.current;
    const blast = blastRef.current;
    const glow = glowRef.current;

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    tl.to(button, {
      scale: 1.1,
      duration: 0.2,
    })

      .to(
        glow,
        {
          scale: 2.5,
          opacity: 0.8,
          duration: 0.4,
        },
        "<"
      )

      .to(
        button,
        {
          scale: 1.3,
          boxShadow:
            "0 0 60px #00aa44,0 0 120px #008833,0 0 200px #005522",
          duration: 0.5,
        },
        "<"
      )

      .to(
        blast,
        {
          scale: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power4.out",
          onStart: () => {
            blast.style.background =
              "radial-gradient(circle,#00ff66,#00aa44,#003322)";
          },
        },
        "<"
      )

      .to(
        particles,
        {
          x: () => gsap.utils.random(-500, 500),
          y: () => gsap.utils.random(-400, 400),
          rotation: () => gsap.utils.random(-720, 720),
          scale: () => gsap.utils.random(0, 2.5),
          opacity: 0,
          duration: 1.2,
          stagger: {
            amount: 0.3,
            from: "center",
          },
          ease: "power4.out",
          onComplete: () => {
            gsap.set(particles, {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              clearProps: "transform",
            });
          },
        },
        "<"
      )

      .to(
        button,
        {
          scale: 0,
          opacity: 0,
          duration: 0.3,
          ease: "back.in(1.5)",
        },
        "<"
      )

      .to(landingRef.current, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => setShowVideo(true),
      });
  };

  return (
    <div className="app">
      {!showVideo && (
        <div ref={landingRef} className="landing">
          {/* Background */}
          <div className="stars-layer"></div>

          {/* Floating Elements */}
          <div className="floating-elements">
            <span className="float-icon f1">✦</span>
            <span className="float-icon f2">✦</span>
            <span className="float-icon f3">✦</span>
            <span className="float-icon f4">✦</span>
            <span className="float-icon f5">✦</span>

            <span className="float-icon f1">✦</span>
            <span className="float-icon f2">✦</span>
            <span className="float-icon f3">✦</span>
            <span className="float-icon f4">✦</span>
            <span className="float-icon f5">✦</span>
          </div>

          {/* Shooting Stars */}
          <div className="shooting-star s1"></div>
          <div className="shooting-star s2"></div>
          <div className="shooting-star s3"></div>

          {/* Effects */}
          <div ref={blastRef} className="blast"></div>
          <div ref={glowRef} className="glow-aura"></div>
          <div
            ref={crackerContainerRef}
            className="cracker-container"
          ></div>

          {/* Coordinator Button */}
<div className="secondvideo">
  <button
    className="coordinator-btn"
    onClick={() => setShowCoordinator(true)}
  >
    🌌 Paradise Team
  </button>
</div>

          {/* Main Button 
          <button
            ref={buttonRef}
            className="neon-btn"
            onClick={handleClick}
          >
            <span className="btn-icon">▶</span>
            <span className="btn-text">CSE</span>
            <span className="btn-sub">PARADISE</span>
          </button>
*/}
          <button
  ref={buttonRef}
  className="neon-btn"
  onClick={handleClick}
>
  <span className="ribbon-v"></span>
  <span className="ribbon-h"></span>

  <span className="bow-left"></span>
  <span className="bow-right"></span>

  <div className="btn-content">
    <span className="btn-icon">▶</span>
    <span className="btn-text">CSE</span>
    <span className="btn-sub">PARADISE</span>
  </div>
</button>
        </div>
      )}

      {/* Main Video */}
      {showVideo && (
        <div className="video-page">
          <div
            ref={videoWrapperRef}
            className="video-wrapper"
          >
            <video
              ref={videoRef}
              autoPlay
             
              className="video-player"
            >
              <source
                src="/welcome.mp4"
                type="video/mp4"
              />
            </video>

            <div className="video-glow"></div>
          </div>
        </div>
      )}

      {/* Coordinator Popup */}
      {showCoordinator && (
        <div
          className="video-modal"
          onClick={() => setShowCoordinator(false)}
        >
          <div
            className="video-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setShowCoordinator(false)}
            >
              ✕
            </button>

           <video
  autoPlay
  
  width="100%"
>
  <source src="/co.mp4" type="video/mp4" />
</video>
          </div>
        </div>
      )}
    </div>
  );
}