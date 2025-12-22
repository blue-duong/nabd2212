import React, { useState, useEffect, useRef } from 'react';
import { FaMusic, FaSlash } from 'react-icons/fa';
import countOnMe from '../assets/content/CountOnMe.mp3';

const MusicControl = () => {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const isExternalMediaPlaying = useRef(false);

  useEffect(() => {
    // Initialize audio with low volume
    if (audioRef.current) {
      audioRef.current.volume = 0.1; // Very low volume (2%)
      audioRef.current.play().catch(e => console.log("Auto-play blocked:", e));
    }

    // Unlock audio on first user interaction (browser policy fix)
    const unlockAudio = () => {
      if (audioRef.current && audioRef.current.paused && !isExternalMediaPlaying.current && !isMuted) {
        audioRef.current.play().catch(() => {});
      }
    };
    
    document.addEventListener('click', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);
    document.addEventListener('keydown', unlockAudio);

    const handleMediaStarted = () => {
      isExternalMediaPlaying.current = true;
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
    };

    const handleMediaEnded = () => {
      isExternalMediaPlaying.current = false;
      if (audioRef.current && !isMuted) {
        audioRef.current.play().catch(() => {});
      }
    };

    document.addEventListener('media_started', handleMediaStarted);
    document.addEventListener('media_ended', handleMediaEnded);
    // Backward compatibility for the event I added in previous step
    document.addEventListener('ended', handleMediaEnded);

    return () => {
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
      document.removeEventListener('keydown', unlockAudio);
      document.removeEventListener('media_started', handleMediaStarted);
      document.removeEventListener('media_ended', handleMediaEnded);
      document.removeEventListener('ended', handleMediaEnded);
    };
  }, [isMuted]);

  const toggleMute = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    
    // Toggle bgm
    if (audioRef.current) {
      audioRef.current.muted = newMutedState;
      if (!newMutedState && !isExternalMediaPlaying.current) {
        audioRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={countOnMe} 
        loop
        autoPlay
      />
      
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
    </>
  );
};

export default MusicControl;
