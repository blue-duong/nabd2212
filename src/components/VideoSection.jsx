import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { config } from '../config';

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
        background: 'linear-gradient(to bottom, #ffe4e1, #ffc0cb)', // Light pink gradient
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        boxSizing: 'border-box'
      }}
    >
      <div ref={contentRef} style={{ textAlign: 'center', maxWidth: '800px', width: '100%' }}>
        <h2 style={{ color: '#d81b60', marginBottom: '2rem', fontFamily: 'serif', fontSize: '2rem' }}>
          {config.video.title}
        </h2>
        
        <div style={{ 
          width: '100%', 
          aspectRatio: '16/9', 
          backgroundColor: '#000', 
          borderRadius: '10px', 
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <video 
            src={config.video.videoUrl} 
            controls 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        <p style={{ marginTop: '1.5rem', fontSize: '1.2rem', color: '#880e4f', fontStyle: 'italic' }}>
          {config.video.captions}
        </p>
      </div>
    </div>
  );
};

export default VideoSection;
