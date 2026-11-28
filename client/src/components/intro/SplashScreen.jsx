import React, { useEffect } from 'react';
import './SplashScreen.css';

// Splash screen with blinking logo and typewriter text
const SplashScreen = ({ onComplete }) => {
  useEffect(() => {
    // After the animation sequence, notify parent
    const timer = setTimeout(() => {
      onComplete && onComplete();
    }, 4500); // total duration of splash
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="splash-overlay" aria-hidden="true">
      <div className="splash-content">
        <h1 className="splash-logo">KSHETRA</h1>
        <p className="splash-tagline typewriter">Every Trip, Perfectly Planned</p>
      </div>
    </div>
  );
};

export default SplashScreen;

