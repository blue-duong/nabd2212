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
        transition: 'opacity 2s ease-in-out',
        height: introFinished ? 'auto' : '100vh',
        overflow: introFinished ? 'visible' : 'hidden'
      }}>
        <VideoSection />
        <AudioHeartsSection />
        <GallerySection />
        <GiftSection />
        <EndingSection />
      </div>
    </div>
  );
}

export default App;
