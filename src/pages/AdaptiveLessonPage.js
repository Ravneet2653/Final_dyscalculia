// src/pages/AdaptiveLessonPage.js

import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdaptiveExercise from '../components/AdaptiveExercise';
import MLAnalytics from '../components/MLAnalytics';

function AdaptiveLessonPage() {
  const navigate = useNavigate();
  const { lessonType } = useParams();
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [results, setResults] = useState(null);

  const handleComplete = (sessionResults) => {
    setResults(sessionResults);
    setSessionComplete(true);
  };

  const getLessonTitle = (type) => {
    const titles = {
      counting: 'Adaptive Counting Practice',
      addition: 'Adaptive Addition Practice',
      subtraction: 'Adaptive Subtraction Practice'
    };
    return titles[type] || 'Adaptive Practice';
  };

  if (showAnalytics) {
    return (
      <div className="adaptive-lesson-page">
        <div className="lesson-container">
          <button 
            className="back-button"
            onClick={() => setShowAnalytics(false)}
          >
            ← Back to Practice
          </button>
          <MLAnalytics />
        </div>
      </div>
    );
  }

  if (sessionComplete && results) {
    return (
      <div className="adaptive-lesson-page">
        <div className="results-container">
          <div className="results-header">
            <h1>🎉 Session Complete!</h1>
            <div className="score-circle">
              <span className="score-value">{results.score}%</span>
              <span className="score-label">Score</span>
            </div>
          </div>

          <div className="results-stats">
            <div className="stat-box correct">
              <span className="stat-icon">✅</span>
              <span className="stat-number">{results.correct}</span>
              <span className="stat-label">Correct</span>
            </div>
            <div className="stat-box incorrect">
              <span className="stat-icon">❌</span>
              <span className="stat-number">{results.incorrect}</span>
              <span className="stat-label">Incorrect</span>
            </div>
            <div className="stat-box total">
              <span className="stat-icon">📝</span>
              <span className="stat-number">{results.totalAttempts}</span>
              <span className="stat-label">Total</span>
            </div>
          </div>

          <div className="results-message">
            {results.score >= 80 ? (
              <div className="message success">
                <h3>🌟 Excellent Work!</h3>
                <p>You're making amazing progress! The difficulty will increase next time.</p>
              </div>
            ) : results.score >= 60 ? (
              <div className="message good">
                <h3>👍 Good Job!</h3>
                <p>You're doing well! Keep practicing to improve further.</p>
              </div>
            ) : (
              <div className="message encourage">
                <h3>💪 Keep Going!</h3>
                <p>Don't worry! We'll adjust the difficulty to help you succeed.</p>
              </div>
            )}
          </div>

          <div className="results-actions">
            <button 
              className="action-btn primary"
              onClick={() => {
                setSessionComplete(false);
                setResults(null);
              }}
            >
              Practice Again
            </button>
            <button 
              className="action-btn secondary"
              onClick={() => setShowAnalytics(true)}
            >
              View Analytics 📊
            </button>
            <button 
              className="action-btn tertiary"
              onClick={() => navigate('/lessons')}
            >
              Back to Lessons
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="adaptive-lesson-page">
      <div className="lesson-container">
        <div className="lesson-header">
          <button 
            className="back-button"
            onClick={() => navigate('/lessons')}
          >
            ← Back
          </button>
          <h1>{getLessonTitle(lessonType)}</h1>
          <button 
            className="analytics-button"
            onClick={() => setShowAnalytics(true)}
          >
            📊 View Analytics
          </button>
        </div>

        <div className="ai-badge">
          <span className="badge-icon">🧠</span>
          <span className="badge-text">AI-Powered Adaptive Learning</span>
        </div>

        <div className="info-banner">
          <p>
            <strong>How it works:</strong> Our AI adjusts the difficulty based on your performance. 
            The more you practice, the smarter it gets at helping you learn!
          </p>
        </div>

        <AdaptiveExercise 
          lessonType={lessonType || 'counting'}
          onComplete={handleComplete}
        />
      </div>
    </div>
  );
}

export default AdaptiveLessonPage;