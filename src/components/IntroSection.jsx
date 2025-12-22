import React, { useRef, useState, useEffect } from 'react';
import introVideo from '../assets/intro.mp4';
import { FaBirthdayCake, FaGift } from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';

const IntroSection = ({ onComplete }) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [showButton, setShowButton] = useState(true);

  // Animation for floating elements
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes float {
        0% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
        50% { transform: translateY(-20px) rotate(10deg); opacity: 1; }
        100% { transform: translateY(0px) rotate(0deg); opacity: 0.8; }
      }
      @keyframes pulse-glow {
        0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 107, 107, 0.7); }
        70% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(255, 107, 107, 0); }
        100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 107, 107, 0); }
      }
      @keyframes twinkle {
        0% { opacity: 0.3; transform: scale(0.8); }
        50% { opacity: 1; transform: scale(1.2); }
        100% { opacity: 0.3; transform: scale(0.8); }
      }
      @keyframes gradientBG {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .floating-item {
        position: absolute;
        animation: float 3s ease-in-out infinite;
        filter: drop-shadow(0 5px 15px rgba(0,0,0,0.1));
      }
      .star-bg {
        position: absolute;
        color: #fff;
        animation: twinkle 2s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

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
    // Dispatch media_ended to resume background music if needed
    document.dispatchEvent(new Event('media_ended'));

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
        background: 'linear-gradient(-45deg, #ff9a9e, #fad0c4, #fad0c4, #ffecd2)',
        backgroundSize: '400% 400%',
        animation: 'gradientBG 15s ease infinite',
        color: '#d81b60',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        position: 'fixed', // Fixed to cover everything initially
        top: 0,
        left: 0,
        zIndex: 50,
        overflow: 'hidden'
      }}
    >
      {/* Decorative Background Elements */}
      {showButton && (
        <>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="star-bg"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`,
                animationDelay: `${Math.random() * 2}s`,
                color: Math.random() > 0.5 ? '#FFD700' : '#fff' // Gold or White
              }}
            >
              <BsStars />
            </div>
          ))}
          
          <div className="floating-item" style={{ top: '15%', left: '15%', fontSize: '3rem', color: '#ff4081', animationDelay: '0s' }}>🎈</div>
          <div className="floating-item" style={{ top: '20%', right: '15%', fontSize: '4rem', color: '#ff80ab', animationDelay: '1s' }}>🎂</div>
          <div className="floating-item" style={{ bottom: '20%', left: '10%', fontSize: '2.5rem', color: '#ff4081', animationDelay: '0.5s' }}>🎁</div>
          <div className="floating-item" style={{ bottom: '15%', right: '20%', fontSize: '3rem', color: '#ff80ab', animationDelay: '1.5s' }}>🎀</div>
        </>
      )}

      {showButton && (
        <div 
          className="glass-card"
          style={{
            zIndex: 60,
            textAlign: 'center',
            padding: '3rem 4rem',
            borderRadius: '30px',
            border: '1px solid rgba(255, 255, 255, 0.8)',
            transform: 'scale(1)',
            transition: 'transform 0.3s ease',
            // animation: 'float 6s ease-in-out infinite' // Removed float animation
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <div style={{ marginBottom: '1.5rem', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
            <FaBirthdayCake size={60} color="#d81b60" />
          </div>
          
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontFamily: 'cursive', 
            margin: '0 0 1rem 0',
            // Removed complex gradient that might be causing issues
            color: '#d81b60', 
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            letterSpacing: '2px'
          }}>
            Happy Birthday
          </h1>
          
          <h2 style={{ 
            fontSize: '2.8rem', 
            color: '#880e4f', 
            margin: '0 0 0.5rem 0',
            fontWeight: '700',
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            textShadow: '1px 1px 2px rgba(255,255,255,0.8)'
          }}>
            Yến Vy
          </h2>
          
          <div style={{ 
            fontSize: '1.8rem', 
            color: '#ad1457', 
            marginBottom: '2.5rem',
            letterSpacing: '8px',
            fontWeight: 'bold',
            opacity: 0.9
          }}>
            22/12
          </div>

          <button 
            onClick={startExperience}
            style={{
              padding: '18px 45px',
              fontSize: '1.5rem',
              cursor: 'pointer',
              background: 'linear-gradient(45deg, #ff4081, #f50057)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              margin: '0 auto',
              animation: 'pulse-glow 2s infinite',
              boxShadow: '0 10px 20px rgba(245, 0, 87, 0.3)',
              transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.1) translateY(-3px)';
              e.target.style.boxShadow = '0 15px 30px rgba(245, 0, 87, 0.5)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1) translateY(0)';
              e.target.style.boxShadow = '0 10px 20px rgba(245, 0, 87, 0.3)';
            }}
          >
            <FaGift /> Mở quà nào!
          </button>
        </div>
      )}

      <video
        ref={videoRef}
        src={introVideo}
        onEnded={handleVideoEnded}
        onPlay={() => document.dispatchEvent(new Event('media_started'))}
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
