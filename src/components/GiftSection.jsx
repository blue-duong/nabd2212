import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { FaGift } from 'react-icons/fa';
import { config } from '../config';

const GiftSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const boxRef = useRef(null);
  const letterRef = useRef(null);
  const containerRef = useRef(null);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);

    const tl = gsap.timeline();

    // Shake animation
    tl.to(boxRef.current, { x: -5, duration: 0.1, yoyo: true, repeat: 5 })
      .to(boxRef.current, { x: 5, duration: 0.1, yoyo: true, repeat: 5 })
      .to(boxRef.current, { scale: 0, opacity: 0, duration: 0.5, ease: "back.in" })
      .to(letterRef.current, { 
        display: 'block', 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: "power2.out" 
      });
  };

  return (
    <div 
      ref={containerRef}
      style={{
        minHeight: '100vh',
        width: '100%',
        background: 'linear-gradient(to right, #ffecd2 0%, #fcb69f 100%)', // Warm gradient
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem'
      }}
    >
      <h2 style={{ marginBottom: '2rem', color: '#d35400', fontFamily: 'serif' }}>
        A Gift from Me 🎁
      </h2>

      {!isOpen && (
        <div 
          ref={boxRef}
          onClick={handleOpen}
          style={{ cursor: 'pointer', color: '#e74c3c' }}
        >
          <FaGift size={150} />
          <p style={{ textAlign: 'center', marginTop: '1rem', color: '#c0392b' }}>Click to open</p>
        </div>
      )}

      <div 
        ref={letterRef}
        style={{
          display: 'none', // Initially hidden
          opacity: 0,
          transform: 'translateY(50px)',
          backgroundColor: 'rgba(255,255,255,0.9)',
          padding: '40px',
          borderRadius: '10px',
          maxWidth: '600px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}
      >
        <div style={{ whiteSpace: 'pre-line', fontSize: '1.2rem', lineHeight: '1.8', fontFamily: 'cursive', color: '#333' }}>
          {config.gift.letter}
        </div>
        
        {config.gift.image && (
          <div style={{ marginTop: '20px' }}>
            <img src={config.gift.image} alt="Gift" style={{ maxWidth: '100%', borderRadius: '5px' }} />
          </div>
        )}

        <button 
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#d35400',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Continue ❤️
        </button>
      </div>
    </div>
  );
};

export default GiftSection;
