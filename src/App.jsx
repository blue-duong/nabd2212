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
      <MusicControl />
      <IntroSection onComplete={() => setIntroFinished(true)} />
      
      <div style={{ 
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
