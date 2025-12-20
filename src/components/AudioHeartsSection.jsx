import React, { useState, useRef, useEffect } from 'react';
import { FaHeart } from 'react-icons/fa';
import Confetti from 'react-confetti';
import gsap from 'gsap';
import { config } from '../config';

const AudioHeartsSection = () => {
  const [activeHeart, setActiveHeart] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);
  const heartsRef = useRef([]);

  const handleHeartClick = (heart, index) => {
    // Stop current audio if playing
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    // Play new audio
    const newAudio = new Audio(heart.audio);
    newAudio.onended = () => {
      setActiveHeart(null);
    };
    audioRef.current = newAudio;
    newAudio.play().catch(e => console.log("Audio play error", e));

    setActiveHeart(heart.id);
    setShowConfetti(true);

    // Animate heart
    gsap.fromTo(heartsRef.current[index], 
      { scale: 1 },
      { scale: 1.5, duration: 0.5, yoyo: true, repeat: 1, ease: "elastic.out(1, 0.3)" }
    );

    // Stop confetti after a few seconds
    setTimeout(() => setShowConfetti(false), 3000);
  };

  useEffect(() => {
      // Floating animation for hearts
      heartsRef.current.forEach((el, i) => {
          if(el) {
            gsap.to(el, {
                y: -20,
                duration: 2 + i * 0.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            })
          }
      })
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)', // Light gradient
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {showConfetti && <Confetti numberOfPieces={200} recycle={false} />}

      <h2 style={{ 
        color: '#ff6b6b', 
        marginBottom: '3rem', 
        textAlign: 'center',
        fontFamily: 'cursive',
        fontSize: '2rem',
        padding: '0 20px'
      }}>
        {config.audioHearts.title}
      </h2>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {config.audioHearts.hearts.map((heart, index) => (
          <div 
            key={heart.id} 
            onClick={() => handleHeartClick(heart, index)}
            style={{ cursor: 'pointer', textAlign: 'center' }}
          >
            <div 
              ref={el => heartsRef.current[index] = el}
              style={{
                color: activeHeart === heart.id ? '#ff4081' : '#ffcdd2',
                transition: 'color 0.3s',
                filter: activeHeart === heart.id ? 'drop-shadow(0 0 10px #ff4081)' : 'none'
              }}
            >
              <FaHeart size={80} />
            </div>
            <p style={{ marginTop: '10px', color: '#888' }}>{heart.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AudioHeartsSection;
