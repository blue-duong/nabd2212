import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { config } from '../config';
import videoHPBD from '../assets/videoHPBD.mp4';

gsap.registerPlugin(ScrollTrigger);

const VideoSection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(contentRef.current, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // Start animation when top of section is 80% down the viewport
        }
      }
    );
  }, []);

  return (
    <div 
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        width: '100%',
        background: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        boxSizing: 'border-box'
      }}
    >
      <div ref={contentRef} className="glass-card" style={{ textAlign: 'center', maxWidth: '800px', width: '100%' }}>
        <h2 style={{ color: '#d81b60', marginBottom: '1rem', fontFamily: 'serif', fontSize: '2rem' }}>
          {config.intro.firstText}
        </h2>
        <h3 style={{ color: '#ad1457', marginBottom: '2rem', fontFamily: 'serif', fontSize: '1.5rem', fontWeight: 'normal' }}>
          {config.intro.secondText}
        </h3>
        
        <div style={{ 
          width: '100%', 
          position: 'relative',
          padding: '10px',
          background: 'linear-gradient(45deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
        }}>
          {/* Decorative elements */}
          <div style={{
            position: 'absolute',
            top: '-15px',
            left: '-15px',
            fontSize: '2rem',
            zIndex: 1
          }}>✨</div>
          <div style={{
            position: 'absolute',
            bottom: '-10px',
            right: '-10px',
            fontSize: '2rem',
            zIndex: 1
          }}>🎁</div>

          <div style={{ 
            width: '100%', 
            // Removed fixed aspect-ratio to let video define height
            backgroundColor: '#000', 
            borderRadius: '10px', 
            overflow: 'hidden',
            position: 'relative',
            zIndex: 0,
            display: 'flex', // Ensure video behaves as block
            justifyContent: 'center'
          }}>
            <video 
              src={videoHPBD} 
              controls 
              onPlay={() => document.dispatchEvent(new Event('media_started'))}
              onPause={() => document.dispatchEvent(new Event('media_ended'))}
              onEnded={() => document.dispatchEvent(new Event('media_ended'))}
              style={{ width: '100%', height: 'auto', maxHeight: '70vh', display: 'block' }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        <p style={{ marginTop: '1.5rem', fontSize: '1.2rem', color: '#880e4f', fontStyle: 'italic' }}>
          {config.video.captions}
        </p>
      </div>
    </div>
  );
};

export default VideoSection;
