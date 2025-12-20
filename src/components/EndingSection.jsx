import React, { useEffect, useRef } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use'; // Need to install react-use for window size or just use window
import { config } from '../config';

const EndingSection = () => {
  const { width, height } = useWindowSize();
  const audioRef = useRef(null);

  useEffect(() => {
    // Attempt to play music on mount (might be blocked if no interaction, but user has likely interacted by now)
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio autoplay blocked", e));
    }
  }, []);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Reload page after scroll to reset everything? Or just scroll.
    // Resetting state in React is harder without a global store, so scroll is good.
    // The user might want to see the Intro again.
    setTimeout(() => {
       window.location.reload(); 
    }, 1000);
  };

  return (
    <div style={{
      height: '100vh',
      width: '100%',
      background: 'radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)', // Night sky
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      color: 'white',
      textAlign: 'center'
    }}>
      <Confetti width={width} height={height} recycle={true} numberOfPieces={100} gravity={0.05} />
      
      <audio ref={audioRef} src={config.ending.music} loop />

      <h1 style={{ 
        fontSize: '3rem', 
        marginBottom: '1rem', 
        textShadow: '0 0 10px #fff, 0 0 20px #ff00de',
        zIndex: 10
      }}>
        {config.ending.title}
      </h1>
      
      <p style={{ 
        fontSize: '1.5rem', 
        marginBottom: '3rem', 
        color: '#aab',
        zIndex: 10
      }}>
        {config.ending.subtitle}
      </p>

      <button 
        onClick={handleReplay}
        style={{
          padding: '15px 30px',
          fontSize: '1.2rem',
          backgroundColor: 'transparent',
          border: '2px solid white',
          color: 'white',
          borderRadius: '30px',
          cursor: 'pointer',
          zIndex: 10,
          transition: 'background 0.3s'
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
        onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
      >
        Replay from Start 🔄
      </button>
    </div>
  );
};

export default EndingSection;
