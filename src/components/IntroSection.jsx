import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { config } from '../config';

const IntroSection = ({ onComplete }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const audioRef = useRef(null);
  const [showButton, setShowButton] = useState(true);

  useEffect(() => {
    // If user interacts, we can try to play audio
    // But browsers block autoplay without interaction.
    // So we show a start button.
  }, []);

  const startExperience = () => {
    setShowButton(false);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed", e));
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (containerRef.current) {
          containerRef.current.style.display = 'none';
        }
        if (onComplete) onComplete();
      }
    });

    // Initial state
    gsap.set(textRef.current, { opacity: 0, y: 20 });

    // Animation sequence
    tl.to(textRef.current, { 
      opacity: 1, 
      y: 0, 
      duration: 1.5, 
      ease: "power2.out",
      text: config.intro.firstText // Using text plugin or just changing content? 
      // GSAP TextPlugin is not installed by default in light version, 
      // so we'll just manipulate the DOM or use state if we wanted to be React-y,
      // but pure GSAP is fine. Let's stick to simple fade out/in for text change.
    })
    .to(textRef.current, { 
      opacity: 1, 
      duration: 3, // Hold for 3 seconds
    })
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 1,
      onComplete: () => {
         if(textRef.current) textRef.current.innerText = config.intro.secondText;
      }
    })
    .to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.5,
    })
    .to(textRef.current, {
      duration: 3 // Hold again
    })
    .to(containerRef.current, {
        opacity: 0,
        duration: 1
    });
  };

  return (
    <div 
      ref={containerRef}
      style={{
        height: '100vh',
        width: '100vw',
        backgroundColor: '#0a0a23', // Deep navy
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
      <audio ref={audioRef} src={config.intro.audio} loop />
      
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
            zIndex: 60
          }}
        >
          Start Surprise 🎁
        </button>
      )}

      {!showButton && (
        <h1 
          ref={textRef}
          style={{
            fontSize: '2rem',
            textAlign: 'center',
            maxWidth: '80%',
            fontFamily: 'sans-serif',
            opacity: 0
          }}
        >
          {config.intro.firstText}
        </h1>
      )}
    </div>
  );
};

export default IntroSection;
