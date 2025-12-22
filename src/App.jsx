import React, { useState } from 'react';
import IntroSection from './components/IntroSection';
import VideoSection from './components/VideoSection';
import AudioHeartsSection from './components/AudioHeartsSection';
import GallerySection from './components/GallerySection';
import GiftSection from './components/GiftSection';
import EndingSection from './components/EndingSection';
import MusicControl from './components/MusicControl';
import './App.css';

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <div className="App">
      <div className="birthday-bg">
        <div className="blobs">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={`blob-${i}`} className="blob" />
          ))}
        </div>
        <div className="sparkles">
          {Array.from({ length: 32 }).map((_, i) => (
            <span
              key={`sparkle-${i}`}
              className="sparkle"
              style={{ left: `${(i * 3.1) % 100}%`, bottom: `${(i * 5.3) % 100}%` }}
            />
          ))}
        </div>
        {/* Floating Icons for extra decoration - Reduced count and localized to sides */}
        <div className="floating-icons">
          {Array.from({ length: 12 }).map((_, i) => { // Reduced from 20 to 12
             const icons = ['❤️', '✨', '🎵', '🎂', '🎁', '🎈', '🌸', '💖'];
             const randomIcon = icons[Math.floor(Math.random() * icons.length)];
             // Calculate position to avoid center (content area)
             // 0-20% (left side) or 80-100% (right side)
             const isLeft = Math.random() > 0.5;
             const leftPos = isLeft ? Math.random() * 20 : 80 + Math.random() * 20;
             
             return (
               <div 
                 key={`float-${i}`} 
                 className="floating-icon"
                 style={{
                   left: `${leftPos}%`,
                   animationDelay: `${Math.random() * 20}s`,
                   fontSize: `${Math.random() * 20 + 20}px`,
                   animationDuration: `${20 + Math.random() * 15}s` // Slower animation
                 }}
               >
                 {randomIcon}
               </div>
             );
          })}
        </div>
      </div>
      <div className="birthday-banner">
        <span>🎂</span>
        <span>Happy Birthday!</span>
        <span>🎉</span>
      </div>
      <MusicControl />
      <IntroSection onComplete={() => setIntroFinished(true)} />
      
      <div className="content" style={{ 
        opacity: introFinished ? 1 : 0, 
        transition: 'opacity 3s ease-in-out',
        height: introFinished ? 'auto' : '100vh',
        overflow: introFinished ? 'visible' : 'hidden'
      }}>
        <div id="video-section">
          <VideoSection />
        </div>
        <div id="hearts-section">
          <AudioHeartsSection />
        </div>
        <div id="gallery-section">
          <GallerySection />
        </div>
        <div id="gift-section">
          <GiftSection />
        </div>
        <div id="ending-section">
          <EndingSection />
        </div>
      </div>
    </div>
  );
}

export default App;
