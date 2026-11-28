import React, { useEffect, useState } from 'react';
import './IntroAnimation.css';

// Simple intro: logo + rotating globe, then zoom‑in to India, then reveal the app
const IntroAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState('rotate'); // rotate → zoom → done

  useEffect(() => {
    // Rotate for 2.5s, then zoom for 2s, then finish
    const t1 = setTimeout(() => setPhase('zoom'), 2500);
    const t2 = setTimeout(() => setPhase('done'), 4600);
    const t3 = setTimeout(() => {
      onComplete && onComplete();
    }, 5000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div className="intro-overlay" aria-hidden="true">
      <div className="intro-content">
        <div className="intro-logo">KSHETRA</div>
        <div className={`intro-globe ${phase}`}></div>
      </div>
    </div>
  );
};

export default IntroAnimation;

