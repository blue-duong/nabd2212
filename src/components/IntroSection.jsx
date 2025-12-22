import React, { useRef, useState } from 'react';
import introVideo from '../assets/intro.mp4';

const IntroSection = ({ onComplete }) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [showButton, setShowButton] = useState(true);

  const startExperience = () => {
    // Manually make video visible immediately to ensure play/fullscreen works
    if (videoRef.current) {
      videoRef.current.style.visibility = 'visible';
      videoRef.current.style.opacity = '1';
      
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(e => console.log("Play error:", e));
      }
      
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen().catch(e => console.log("Fullscreen error:", e));
      } else if (videoRef.current.webkitRequestFullscreen) { /* Safari */
        videoRef.current.webkitRequestFullscreen();
      } else if (videoRef.current.msRequestFullscreen) { /* IE11 */
        videoRef.current.msRequestFullscreen();
      }
    }
    
    setShowButton(false);
  };

  const handleVideoEnded = () => {
    // Start fade out animation
    if (videoRef.current) {
      videoRef.current.style.transition = 'opacity 1.5s ease-out';
      videoRef.current.style.opacity = '0';
    }
    
    // Wait for fade out to complete before hiding container and triggering completion
    setTimeout(() => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      if (containerRef.current) {
        containerRef.current.style.display = 'none';
      }
      if (onComplete) onComplete();
    }, 1500); // Match transition duration
  };

  return (
    <div 
      ref={containerRef}
      style={{
        height: '100vh',
        width: '100vw',
        backgroundColor: '#000',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        position: 'fixed', // Fixed to cover everything initially
        top: 0,
        left: 0,
        zIndex: 50,
      }}
    >
      {showButton && (
        <button 
          onClick={startExperience}
          style={{
            padding: '10px 20px',
            fontSize: '1.2rem',
            cursor: 'pointer',
            backgroundColor: '#ff4081',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            zIndex: 60,
            position: 'relative'
          }}
        >
          Start Surprise 🎁
        </button>
      )}

      <video
        ref={videoRef}
        src={introVideo}
        onEnded={handleVideoEnded}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: 55,
          backgroundColor: '#000',
          visibility: showButton ? 'hidden' : 'visible',
          opacity: showButton ? 0 : 1,
          transition: 'opacity 0.5s'
        }}
        playsInline
        controls={false}
      />
    </div>
  );
};

export default IntroSection;
