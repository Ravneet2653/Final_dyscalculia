// src/pages/LessonHub.js - UPDATED WITH ML

import React from 'react';
import { useNavigate } from 'react-router-dom';

function LessonHub() {
  const navigate = useNavigate();

  const lessons = [
    {
      id: 1,
      title: 'Counting Objects',
      description: 'Learn to count from 1 to 5 with fun objects',
      icon: '🔢',
      difficulty: 'Beginner',
      duration: '15 min',
      path: '/lessons/counting',
      completed: false,
      isAdaptive: false
    },
    {
      id: 2,
      title: '🧠 AI Counting Practice',
      description: 'Adaptive counting that adjusts to your skill level',
      icon: '🤖',
      difficulty: 'Adaptive',
      duration: '10 min',
      path: '/adaptive/counting',
      completed: false,
      isAdaptive: true
    },
    {
      id: 3,
      title: '🧠 AI Addition Practice',
      description: 'Smart addition exercises that learn from you',
      icon: '➕',
      difficulty: 'Adaptive',
      duration: '10 min',
      path: '/adaptive/addition',
      completed: false,
      isAdaptive: true
    },
    {
      id: 4,
      title: '🧠 AI Subtraction Practice',
      description: 'Intelligent subtraction that matches your pace',
      icon: '➖',
      difficulty: 'Adaptive',
      duration: '10 min',
      path: '/adaptive/subtraction',
      completed: false,
      isAdaptive: true
    }
  ];

  return (
    <div className="lesson-hub-page">
      <div className="lesson-hub-container">
        <div className="hub-header">
          <h1>📚 Learning Lessons</h1>
          <p>Choose a lesson to start your learning journey!</p>
        </div>

        <div className="ai-info-banner">
          <span className="banner-icon">🧠</span>
          <div className="banner-content">
            <h3>Try Our AI-Powered Lessons!</h3>
            <p>Our adaptive learning system adjusts difficulty based on your performance, helping you learn at your own pace.</p>
          </div>
        </div>

        <div className="lessons-grid">
          {lessons.map(lesson => (
            <div key={lesson.id} className={`lesson-card ${lesson.isAdaptive ? 'adaptive-card' : ''}`}>
              {lesson.isAdaptive && (
                <div className="ai-badge-corner">
                  <span>AI</span>
                </div>
              )}
              
              <div className="lesson-icon">{lesson.icon}</div>
              <h3 className="lesson-title">{lesson.title}</h3>
              <p className="lesson-description">{lesson.description}</p>
              
              <div className="lesson-meta">
                <span className={`lesson-difficulty ${lesson.isAdaptive ? 'adaptive' : ''}`}>
                  {lesson.difficulty}
                </span>
                <span className="lesson-duration">⏱️ {lesson.duration}</span>
              </div>

              {lesson.completed && (
                <div className="completion-badge">✅ Completed</div>
              )}

              <button 
                className={`start-lesson-button ${lesson.isAdaptive ? 'adaptive-button' : ''}`}
                onClick={() => navigate(lesson.path)}
              >
                {lesson.completed ? 'Review Lesson' : 'Start Lesson'} →
              </button>
            </div>
          ))}
        </div>

        <div className="hub-footer">
          <p>More lessons coming soon! 🌟</p>
        </div>
      </div>
    </div>
  );
}

export default LessonHub;