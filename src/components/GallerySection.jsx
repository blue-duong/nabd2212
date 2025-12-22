import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useWindowSize } from 'react-use';
import { config } from '../config';

gsap.registerPlugin(ScrollTrigger);

const GallerySection = () => {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);
  const { width } = useWindowSize();
  const isMobile = width < 768;

  useEffect(() => {
    itemsRef.current.forEach((el, index) => {
      gsap.fromTo(el, 
        { opacity: 0, x: index % 2 === 0 ? -100 : 100 }, // Alternate slide direction
        {
          opacity: 1,
          x: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 60%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        minHeight: '100vh',
        background: 'transparent',
        padding: '4rem 2rem',
        overflowX: 'hidden'
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '4rem', color: '#555', fontFamily: 'serif', fontSize: '2.5rem' }}>
        Greetings from friends
      </h2>

      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        {config.gallery.friends.map((f, index) => (
          <div 
            key={f.id}
            ref={el => itemsRef.current[index] = el}
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : (index % 2 === 0 ? 'row' : 'row-reverse'),
              alignItems: 'center',
              gap: '2rem',
              backgroundColor: 'rgba(255,255,255,0.6)',
              padding: '20px',
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
            }}
          >
            <div style={{ flex: 1, textAlign: isMobile ? 'center' : (index % 2 === 0 ? 'left' : 'right') }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 600, color: '#333', marginBottom: '10px' }}>
                {f.name}
              </div>
              <div style={{ fontSize: '1.1rem', fontFamily: 'cursive', color: '#444', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                {f.message}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GallerySection;
