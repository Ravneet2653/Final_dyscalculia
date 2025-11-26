// src/components/RewardAnimation.js

import React, { useState, useEffect } from 'react';

function RewardAnimation({ message = "You are a Number Explorer! 🌟", onComplete }) {
  const [confetti, setConfetti] = useState([]);
  
  useEffect(() => {
    // Generate confetti particles
    const particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2,
        emoji: ['⭐', '🌟', '✨', '🎉', '🎊', '💫'][Math.floor(Math.random() * 6)]
      });
    }
    setConfetti(particles);
  }, []);

  return (
    <div className="reward-container">
      <div className="reward-content">
        <h1 className="reward-title">🎉 Amazing Work! 🎉</h1>
        <p className="reward-message">{message}</p>
        
        <div className="achievement-badge">
          <div className="badge-circle">
            <span className="badge-emoji">🏆</span>
          </div>
          <p className="badge-text">Lesson Complete!</p>
        </div>

        <div className="reward-actions">
          <button className="reward-button primary" onClick={onComplete}>
            Continue Learning →
          </button>
          <button className="reward-button secondary" onClick={() => {
            // Trigger calm time animation
            alert('Calm time feature coming soon! 🧘');
          }}>
            🧘 Take a Calm Break
          </button>
        </div>
      </div>

      {/* Confetti animation */}
      <div className="confetti-container">
        {confetti.map(particle => (
          <div
            key={particle.id}
            className="confetti-particle"
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`
            }}
          >
            {particle.emoji}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RewardAnimation;