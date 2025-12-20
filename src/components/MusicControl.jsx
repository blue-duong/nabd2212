import React, { useState, useEffect } from 'react';
import { FaMusic, FaSlash } from 'react-icons/fa';

const MusicControl = () => {
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // Find all audio and video elements
    const mediaElements = document.querySelectorAll('audio, video');
    mediaElements.forEach(el => {
      el.muted = !isMuted;
    });
  };

  return (
    <button
      onClick={toggleMute}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        border: 'none',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        color: '#333'
      }}
      title={isMuted ? "Unmute" : "Mute"}
    >
      {isMuted ? (
        <div style={{ position: 'relative' }}>
          <FaMusic size={20} />
          <FaSlash 
            size={20} 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              color: 'red',
              transform: 'rotate(90deg)' 
            }} 
          />
        </div>
      ) : (
        <FaMusic size={20} />
      )}
    </button>
  );
};

export default MusicControl;
