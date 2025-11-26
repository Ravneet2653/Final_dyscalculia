// src/pages/CountingLesson.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BreathingAnimation from '../components/BreathingAnimation';
import NumberCard from '../components/NumberCard';
import DragDropGame from '../components/DragDropGame';
import { numberCards, dragDropActivities, speakText } from '../data/lessonData';

function CountingLesson() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [currentGameIndex, setCurrentGameIndex] = useState(0);
  const [repeatCount, setRepeatCount] = useState(0);

  // ============================
  // STEP 1: Warm-up Focus (Breathing)
  // ============================
  const renderWarmUp = () => (
    <BreathingAnimation 
      onComplete={() => setStep(2)}
      duration={120000} // 2 minutes
    />
  );

  // ============================
  // STEP 2: Visual Number Learning
  // ============================
  const renderVisualLearning = () => {
    const currentCard = numberCards[currentCardIndex];

    const handleNext = () => {
      if (currentCardIndex < numberCards.length - 1) {
        setCurrentCardIndex(currentCardIndex + 1);
      } else {
        setStep(3);
      }
    };

    const handlePrevious = () => {
      if (currentCardIndex > 0) {
        setCurrentCardIndex(currentCardIndex - 1);
      }
    };

    return (
      <div className="visual-learning-section">
        <h2 className="section-title">📖 Let's Learn Numbers!</h2>
        <p className="section-subtitle">Click on the card to hear the number</p>

        <div className="progress-indicator">
          {currentCardIndex + 1} of {numberCards.length}
        </div>

        <NumberCard {...currentCard} />

        <div className="lesson-navigation">
          <button 
            className="nav-button secondary"
            onClick={handlePrevious}
            disabled={currentCardIndex === 0}
          >
            ← Previous
          </button>
          <button 
            className="nav-button primary"
            onClick={handleNext}
          >
            {currentCardIndex === numberCards.length - 1 ? 'Next Step →' : 'Next →'}
          </button>
        </div>
      </div>
    );
  };

  // ============================
  // STEP 3: Count & Repeat
  // ============================
  const renderCountRepeat = () => {
    const handleRepeat = () => {
      const numbers = ['One', 'Two', 'Three', 'Four', 'Five'];
      speakText(`Say after me: ${numbers.join(', ')}`);
      setRepeatCount(repeatCount + 1);

      if (repeatCount >= 2) {
        setTimeout(() => setStep(4), 3000);
      }
    };

    return (
      <div className="count-repeat-section">
        <h2 className="section-title">🗣️ Let's Practice Together!</h2>
        <p className="section-subtitle">Listen and repeat after me</p>

        <div className="numbers-display">
          {numberCards.map((card, index) => (
            <div key={index} className="number-bubble">
              <span className="bubble-number">{card.number}</span>
              <span className="bubble-emoji">{card.emoji}</span>
            </div>
          ))}
        </div>

        <button className="speak-together-button" onClick={handleRepeat}>
          🔊 Listen & Repeat
        </button>

        <p className="repeat-count">Practice rounds: {repeatCount}/3</p>

        {repeatCount >= 2 && (
          <button className="nav-button primary" onClick={() => setStep(4)}>
            Ready for Games! →
          </button>
        )}
      </div>
    );
  };

  // ============================
  // STEP 4: Number Practice (Interactive Games)
  // ============================
  const renderNumberPractice = () => {
    const currentActivity = dragDropActivities[currentGameIndex];

    const handleGameComplete = (success) => {
      if (success) {
        if (currentGameIndex < dragDropActivities.length - 1) {
          setTimeout(() => setCurrentGameIndex(currentGameIndex + 1), 2000);
        } else {
          setTimeout(() => setStep(5), 2000);
        }
      }
    };

    return (
      <div className="number-practice-section">
        <h2 className="section-title">🎮 Let's Play & Learn!</h2>
        <p className="section-subtitle">
          Game {currentGameIndex + 1} of {dragDropActivities.length}
        </p>

        <DragDropGame 
          activity={currentActivity}
          onComplete={handleGameComplete}
        />
      </div>
    );
  };

  // ============================
  // STEP 5: Reward & Reflect
  // ============================
  const renderReward = () => {
    const handleComplete = () => {
      const existingLessons = JSON.parse(localStorage.getItem('completedLessons') || '[]');
      const newCompletion = {
        id: Date.now(),
        lessonName: 'Counting Objects',
        date: new Date().toISOString(),
        steps: 5
      };
      existingLessons.push(newCompletion);
      localStorage.setItem('completedLessons', JSON.stringify(existingLessons));

      navigate('/lessons/complete', { 
        state: { 
          lessonName: 'Counting Objects',
          stepsCompleted: 5 
        } 
      });
    };

    return (
      <div className="reward-section">
        <div className="reward-animation">
          <h1 className="reward-title">🎉 You Are a Number Explorer! 🎉</h1>
          <div className="floating-stars">
            {['⭐', '🌟', '✨', '💫', '🎊'].map((star, i) => (
              <span 
                key={i} 
                className="floating-star"
                style={{
                  animationDelay: `${i * 0.2}s`,
                  left: `${20 + i * 15}%`
                }}
              >
                {star}
              </span>
            ))}
          </div>

          <div className="completion-badge">
            <div className="badge-circle">
              <span className="badge-emoji">🏆</span>
            </div>
            <p className="badge-text">Lesson Complete!</p>
          </div>

          <div className="lesson-summary">
            <h3>What you learned today:</h3>
            <ul>
              <li>✓ Counted from 1 to 5</li>
              <li>✓ Matched numbers with objects</li>
              <li>✓ Practiced with fun games</li>
              <li>✓ Built confidence with numbers</li>
            </ul>
          </div>

          <div className="reward-actions">
            <button className="action-button primary" onClick={handleComplete}>
              View Certificate & Dashboard →
            </button>
            <button 
              className="action-button calm" 
              onClick={() => {
                setStep(1);
                setCurrentCardIndex(0);
                setCurrentGameIndex(0);
                setRepeatCount(0);
              }}
            >
              🧘 Calm Time (Breathing Exercise)
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================
  // RENDER CURRENT STEP
  // ============================
  const renderCurrentStep = () => {
    switch (step) {
      case 1: return renderWarmUp();
      case 2: return renderVisualLearning();
      case 3: return renderCountRepeat();
      case 4: return renderNumberPractice();
      case 5: return renderReward();
      default: return renderWarmUp();
    }
  };

  // ============================
  // MAIN RETURN
  // ============================
  return (
    <div className="counting-lesson-page">
      <div className="lesson-progress-bar">
        <div className="progress-steps">
          {[1, 2, 3, 4, 5].map(s => (
            <div 
              key={s} 
              className={`progress-step ${s <= step ? 'active' : ''} ${s < step ? 'completed' : ''}`}
            >
              <div className="step-circle">{s}</div>
              <span className="step-label">
                {s === 1 && 'Warm-up'}
                {s === 2 && 'Learn'}
                {s === 3 && 'Repeat'}
                {s === 4 && 'Practice'}
                {s === 5 && 'Reward'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {renderCurrentStep()}
    </div>
  );
}

export default CountingLesson;
