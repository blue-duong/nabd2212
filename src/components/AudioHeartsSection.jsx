import React, { useState, useRef, useEffect } from 'react';
import { FaHeart, FaPlay, FaVideo, FaImage } from 'react-icons/fa';
import Confetti from 'react-confetti';
import gsap from 'gsap';
import { config } from '../config';

const AudioHeartsSection = () => {
  const [activeHeart, setActiveHeart] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);
  const heartsRef = useRef([]);
  const [overlay, setOverlay] = useState(null);
  const videoRef = useRef(null);

  const handleHeartClick = (heart, index) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    if (heart.type === 'audio') {
      if (audioRef.current) {
        audioRef.current.src = heart.src;
        audioRef.current.onended = () => {
          setActiveHeart(null);
        };
        audioRef.current.play().catch(() => {});
      }
    } else if (heart.type === 'video') {
      setOverlay({ type: 'video', src: heart.src, label: heart.label, message: heart.message });
    } else if (heart.type === 'image') {
      setOverlay({ type: 'image', src: heart.src, label: heart.label, message: heart.message });
    }

    setActiveHeart(heart.id);
    setShowConfetti(true);

    gsap.fromTo(heartsRef.current[index], 
      { scale: 1 },
      { scale: 1.5, duration: 0.5, yoyo: true, repeat: 1, ease: "elastic.out(1, 0.3)" }
    );

    setTimeout(() => setShowConfetti(false), 3000);
  };

  useEffect(() => {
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

  const closeOverlay = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setOverlay(null);
    setActiveHeart(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      background: 'transparent',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <audio ref={audioRef} style={{ display: 'none' }} />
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

      {overlay && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '10px',
            padding: '20px',
            maxWidth: '90vw',
            maxHeight: '85vh',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}>
            {overlay.type === 'video' && (
              <video
                ref={videoRef}
                src={overlay.src}
                controls
                autoPlay
                style={{ width: '80vw', maxWidth: '1000px', maxHeight: '70vh', borderRadius: '8px' }}
              />
            )}
            {overlay.type === 'image' && (
              <img
                src={overlay.src}
                alt={overlay.label}
                style={{ width: '80vw', maxWidth: '1000px', maxHeight: '70vh', objectFit: 'contain', borderRadius: '8px' }}
              />
            )}
            <div style={{ marginTop: '12px', textAlign: 'center' }}>
              <div style={{ fontWeight: 600, color: '#333' }}>{overlay.label}</div>
              {overlay.message && <div style={{ color: '#555' }}>{overlay.message}</div>}
            </div>
            <div style={{ marginTop: '16px', textAlign: 'center' }}>
              <button
                onClick={closeOverlay}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#ff6b6b',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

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
            <div style={{ marginTop: '10px', color: '#888', display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
              {heart.type === 'audio' && <FaPlay size={16} />}
              {heart.type === 'video' && <FaVideo size={16} />}
              {heart.type === 'image' && <FaImage size={16} />}
              <span>{heart.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AudioHeartsSection;
