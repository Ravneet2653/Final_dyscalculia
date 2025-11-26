// src/components/BreathingAnimation.js

import React, { useState, useEffect } from 'react';

function BreathingAnimation({ onComplete, duration = 120000 }) {
  const [phase, setPhase] = useState('inhale'); // inhale, hold, exhale
  const [cycleCount, setCycleCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(duration / 1000);

  useEffect(() => {
    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1 && onComplete) {
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    // Breathing cycle
    const phaseTimings = {
      inhale: 4000,
      hold: 2000,
      exhale: 4000
    };

    const cycleTimer = setTimeout(() => {
      if (phase === 'inhale') {
        setPhase('hold');
      } else if (phase === 'hold') {
        setPhase('exhale');
      } else {
        setPhase('inhale');
        setCycleCount(prev => prev + 1);
      }
    }, phaseTimings[phase]);

    return () => clearTimeout(cycleTimer);
  }, [phase]);

  const getInstructions = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe In... 👃';
      case 'hold':
        return 'Hold... ⏸️';
      case 'exhale':
        return 'Breathe Out... 💨';
      default:
        return 'Breathe...';
    }
  };

  const getCircleSize = () => {
    switch (phase) {
      case 'inhale':
        return '200px';
      case 'hold':
        return '200px';
      case 'exhale':
        return '100px';
      default:
        return '150px';
    }
  };

  return (
    <div className="breathing-container">
      <h2 className="breathing-title">Let's Get Ready to Count Together! 🌟</h2>
      <p className="breathing-subtitle">Take a moment to breathe and focus</p>
      
      <div className="breathing-circle-wrapper">
        <div 
          className="breathing-circle"
          style={{
            width: getCircleSize(),
            height: getCircleSize(),
            transition: phase === 'inhale' ? 'all 4s ease-in-out' : 
                       phase === 'exhale' ? 'all 4s ease-in-out' : 
                       'all 2s ease-in-out'
          }}
        >
          <span className="breathing-text">{getInstructions()}</span>
        </div>
      </div>

      <div className="breathing-info">
        <p>Cycle: {cycleCount + 1}</p>
        <p>Time remaining: {timeLeft}s</p>
      </div>

      <button className="skip-button" onClick={onComplete}>
        Skip to Lesson →
      </button>
    </div>
  );
}

export default BreathingAnimation;