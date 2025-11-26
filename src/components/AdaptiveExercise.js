// src/components/AdaptiveExercise.js

import React, { useState, useEffect } from 'react';
import { createMLEngine } from '../utils/mlEngine';

function AdaptiveExercise({ lessonType = 'counting', onComplete }) {
  const [mlEngine] = useState(() => createMLEngine());
  const [currentExercise, setCurrentExercise] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [startTime, setStartTime] = useState(Date.now());
  const [sessionData, setSessionData] = useState({
    correct: 0,
    incorrect: 0,
    mistakes: [],
    successful: []
  });

  // Load first exercise
  useEffect(() => {
    loadNextExercise();
  }, []);

  const loadNextExercise = () => {
    const { exercise, difficulty, difficultyName } = mlEngine.difficultyEngine.generateExercise(lessonType);
    setCurrentExercise({ ...exercise, difficulty, difficultyName });
    setUserAnswer('');
    setFeedback('');
    setStartTime(Date.now());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const responseTime = Date.now() - startTime;
    const isCorrect = parseInt(userAnswer) === currentExercise.answer;

    if (isCorrect) {
      setFeedback('✅ Correct! Great job!');
      setSessionData(prev => ({
        ...prev,
        correct: prev.correct + 1,
        successful: [...prev.successful, currentExercise.question]
      }));
    } else {
      setFeedback(`❌ Not quite. The answer is ${currentExercise.answer}. Let's try another!`);
      setSessionData(prev => ({
        ...prev,
        incorrect: prev.incorrect + 1,
        mistakes: [...prev.mistakes, currentExercise.question]
      }));
    }

    // Record this attempt
    const totalAttempts = sessionData.correct + sessionData.incorrect + 1;
    const score = ((sessionData.correct + (isCorrect ? 1 : 0)) / totalAttempts) * 100;

    mlEngine.metrics.recordSession({
      lessonType,
      difficulty: currentExercise.difficulty,
      score: isCorrect ? 100 : 0,
      timeSpent: responseTime,
      mistakes: isCorrect ? [] : [currentExercise.question],
      successfulTasks: isCorrect ? [currentExercise.question] : [],
      responseTime
    });

    // Load next exercise after delay
    setTimeout(() => {
      if (totalAttempts >= 10) {
        // Session complete
        if (onComplete) {
          onComplete({
            score: Math.round(score),
            totalAttempts,
            correct: sessionData.correct + (isCorrect ? 1 : 0),
            incorrect: sessionData.incorrect + (isCorrect ? 0 : 1)
          });
        }
      } else {
        loadNextExercise();
      }
    }, 2000);
  };

  const handleNumberPadClick = (num) => {
    setUserAnswer(userAnswer + num);
  };

  const handleClear = () => {
    setUserAnswer('');
  };

  const handleBackspace = () => {
    setUserAnswer(userAnswer.slice(0, -1));
  };

  if (!currentExercise) {
    return <div className="loading">Loading exercise...</div>;
  }

  const progress = sessionData.correct + sessionData.incorrect;
  const totalExercises = 10;

  return (
    <div className="adaptive-exercise">
      <div className="exercise-header">
        <div className="difficulty-badge" data-level={currentExercise.difficulty}>
          {currentExercise.difficultyName}
        </div>
        <div className="progress-info">
          Question {progress + 1} of {totalExercises}
        </div>
      </div>

      <div className="exercise-content">
        <div className="visual-display">
          <div className="visual-emojis">{currentExercise.visual}</div>
        </div>

        <h2 className="exercise-question">{currentExercise.question}</h2>

        <form onSubmit={handleSubmit} className="answer-form">
          <div className="answer-display">
            {userAnswer || '?'}
          </div>

          <div className="number-pad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(num => (
              <button
                key={num}
                type="button"
                className="num-button"
                onClick={() => handleNumberPadClick(num)}
              >
                {num}
              </button>
            ))}
            <button type="button" className="clear-button" onClick={handleClear}>
              Clear
            </button>
            <button type="button" className="backspace-button" onClick={handleBackspace}>
              ⌫
            </button>
          </div>

          <button 
            type="submit" 
            className="submit-button"
            disabled={!userAnswer}
          >
            Submit Answer →
          </button>
        </form>

        {feedback && (
          <div className={`feedback ${feedback.includes('✅') ? 'correct' : 'incorrect'}`}>
            {feedback}
          </div>
        )}
      </div>

      <div className="session-stats">
        <div className="stat-item correct">
          <span className="stat-icon">✅</span>
          <span className="stat-value">{sessionData.correct}</span>
        </div>
        <div className="stat-item incorrect">
          <span className="stat-icon">❌</span>
          <span className="stat-value">{sessionData.incorrect}</span>
        </div>
      </div>
    </div>
  );
}

export default AdaptiveExercise;