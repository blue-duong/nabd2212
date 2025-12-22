import React, { useState, useRef, useEffect } from 'react';
import { FaHeart, FaPlay, FaVideo, FaImage } from 'react-icons/fa';
import Confetti from 'react-confetti';
import gsap from 'gsap';
import { config } from '../config';

// Import assets from content folder
import video1 from '../assets/content/video1.mp4';
import video2 from '../assets/content/video2.mp4';
import video3 from '../assets/content/video3.mp4';  
import video4 from '../assets/content/video4.mp4';
import video5 from '../assets/content/video5.mp4';
import video6 from '../assets/content/video6.mp4';


// import audio1 from '../assets/content/audio1.mp3'; // Example
// import image1 from '../assets/content/image1.jpg'; // Example

// Map assets to IDs or names for easy access
const assets = {
  video1: video1,
  video2: video2,
  video3: video3,
  video4: video4,
  video5: video5,
  video6: video6,
};

const AudioHeartsSection = () => {
  const [activeHeart, setActiveHeart] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  // Track opened hearts to reveal names
  const [openedHearts, setOpenedHearts] = useState(new Set());
  const audioRef = useRef(null);
  const heartsRef = useRef([]);
  const [overlay, setOverlay] = useState(null);
  const videoRef = useRef(null);

  const handleHeartClick = (heart, index) => {
    // Resolve src if it's a key in assets map
    const src = assets[heart.src] || heart.src;

    // Mark heart as opened
    setOpenedHearts(prev => new Set(prev).add(heart.id));

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    if (heart.type === 'voice') { // Changed from 'audio' to 'voice' based on user request/config
      if (audioRef.current) {
        audioRef.current.src = src;
        audioRef.current.onended = () => {
          setActiveHeart(null);
          // Manually dispatch ended event to notify MusicControl to resume
          document.dispatchEvent(new Event('media_ended'));
        };
        audioRef.current.play().then(() => {
          document.dispatchEvent(new Event('media_started'));
        }).catch(() => {});
        // Show overlay for audio too to show the name
        setOverlay({ type: 'voice', src: src, label: heart.name, message: heart.message });
      }
    } else if (heart.type === 'video') {
      setOverlay({ type: 'video', src: src, label: heart.name, message: heart.message });
    } else if (heart.type === 'image') {
      setOverlay({ type: 'image', src: src, label: heart.name, message: heart.message });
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
    // Also stop audio if it's playing
    if (audioRef.current) {
      audioRef.current.pause();
    }
    document.dispatchEvent(new Event('media_ended'));
    setOverlay(null);
    setActiveHeart(null);
  };

  return (
    <div style={{
      position: 'relative',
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
          backgroundColor: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          perspective: '1000px'
        }}>
          <div 
            className="message-popup"
            style={{
              backgroundColor: '#fff',
              borderRadius: '20px',
              padding: '10px',
              maxWidth: '90vw',
              maxHeight: '85vh',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
              position: 'relative',
              animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              border: '4px solid #fff',
              outline: '4px solid #ff6b6b'
            }}
          >
            {/* Close button - absolute positioned like a sticker */}
            <button
              onClick={closeOverlay}
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '40px',
                height: '40px',
                backgroundColor: '#ff6b6b',
                color: '#fff',
                border: 'none',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                zIndex: 10
              }}
            >
              ×
            </button>

            {/* Content Container with rounded corners */}
            <div style={{
              borderRadius: '15px',
              overflow: 'hidden',
              background: '#000'
            }}>
              {overlay.type === 'video' && (
                <video
                  ref={videoRef}
                  src={overlay.src}
                  controls
                  autoPlay
                  onPlay={() => document.dispatchEvent(new Event('media_started'))}
                  onPause={() => document.dispatchEvent(new Event('media_ended'))}
                  onEnded={() => document.dispatchEvent(new Event('media_ended'))}
                  style={{ width: '80vw', maxWidth: '800px', maxHeight: '70vh', display: 'block' }}
                />
              )}
              {overlay.type === 'image' && (
                <img
                  src={overlay.src}
                  alt={overlay.label}
                  style={{ width: '80vw', maxWidth: '800px', maxHeight: '70vh', objectFit: 'contain', display: 'block' }}
                />
              )}
              {overlay.type === 'voice' && (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '4rem', 
                  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                  minWidth: '300px'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: '#ff6b6b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    animation: 'pulse 1.5s infinite'
                  }}>
                    <FaPlay size={30} color="#fff" />
                  </div>
                  <div style={{ color: '#555', fontStyle: 'italic' }}>Đang phát lời chúc... 🎵</div>
                </div>
              )}
            </div>
          </div>
          
          <style>{`
            @keyframes popIn {
              0% { transform: scale(0.5) translateY(50px); opacity: 0; }
              100% { transform: scale(1) translateY(0); opacity: 1; }
            }
            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.7); }
              70% { box-shadow: 0 0 0 15px rgba(255, 107, 107, 0); }
              100% { box-shadow: 0 0 0 0 rgba(255, 107, 107, 0); }
            }
          `}</style>
        </div>
      )}

      <div className="glass-card" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '1000px', width: '90%' }}>
        {config.audioHearts.hearts.map((heart, index) => (
          <div 
            key={heart.id}
            ref={el => heartsRef.current[index] = el}
            onClick={() => handleHeartClick(heart, index)}
            style={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transition: 'transform 0.3s ease',
              position: 'relative' // for label
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
             {/* Heart Icon Container */}
            <div style={{
              width: '80px',
              height: '80px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              background: openedHearts.has(heart.id) 
                ? 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' // Lighter/different color when opened
                : 'linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)',
              borderRadius: '50%',
              boxShadow: '0 10px 20px rgba(255, 107, 107, 0.4)',
              marginBottom: '10px',
              position: 'relative',
              overflow: 'hidden'
            }}>
                <FaHeart size={40} color="white" style={{ zIndex: 2 }} />
                
                {/* Type indicator icon (small) */}
                <div style={{
                    position: 'absolute',
                    bottom: '15px',
                    right: '15px',
                    zIndex: 3,
                    color: 'rgba(255,255,255,0.9)'
                }}>
                    {heart.type === 'voice' && <FaPlay size={12} />}
                    {/* {heart.type === 'video' && <FaVideo size={12} />} */}
                    {heart.type === 'image' && <FaImage size={12} />}
                </div>

                {/* Shine effect */}
                <div style={{
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%)',
                    transform: 'rotate(45deg)',
                    animation: 'shine 3s infinite'
                }} />
            </div>

            {/* Label below heart */}
            <div style={{
                color: '#fff',
                fontWeight: 'bold',
                textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                fontSize: '1.1rem',
                marginTop: '5px',
                padding: '4px 12px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '15px',
                backdropFilter: 'blur(5px)'
            }}>
                {heart.label}
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default AudioHeartsSection;
