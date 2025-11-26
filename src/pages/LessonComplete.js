// src/pages/LessonComplete.js

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import RewardAnimation from '../components/RewardAnimation';

function LessonComplete() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showCertificate, setShowCertificate] = useState(false);
  
  const { lessonName, stepsCompleted } = location.state || { 
    lessonName: 'Lesson', 
    stepsCompleted: 0 
  };

  useEffect(() => {
    setTimeout(() => setShowCertificate(true), 1000);
  }, []);

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="lesson-complete-page">
      {!showCertificate ? (
        <RewardAnimation 
          message="You are a Number Explorer! 🌟"
          onComplete={() => setShowCertificate(true)}
        />
      ) : (
        <div className="certificate-container">
          <div className="certificate">
            <div className="certificate-border">
              <div className="certificate-content">
                <h1 className="certificate-title">🏆 Certificate of Achievement 🏆</h1>
                
                <p className="certificate-text">This certifies that</p>
                <h2 className="student-name">Amazing Learner</h2>
                
                <p className="certificate-text">has successfully completed</p>
                <h3 className="lesson-name">{lessonName}</h3>
                
                <div className="certificate-details">
                  <p>Steps Completed: <strong>{stepsCompleted}/5</strong></p>
                  <p>Date: <strong>{getCurrentDate()}</strong></p>
                </div>

                <div className="certificate-badges">
                  <div className="badge-item">
                    <span className="badge-icon">🎯</span>
                    <p>Focus Master</p>
                  </div>
                  <div className="badge-item">
                    <span className="badge-icon">🧠</span>
                    <p>Quick Learner</p>
                  </div>
                  <div className="badge-item">
                    <span className="badge-icon">⭐</span>
                    <p>Number Star</p>
                  </div>
                </div>

                <div className="certificate-footer">
                  <p className="signature-line">___________________________</p>
                  <p className="signature-label">Dyscalculia Buddy</p>
                </div>
              </div>
            </div>
          </div>

          <div className="completion-actions">
            <button className="action-button primary" onClick={() => navigate('/lessons')}>
              ← Back to Lessons
            </button>
            <button className="action-button secondary" onClick={() => navigate('/dashboard')}>
              View Dashboard →
            </button>
            <button className="action-button download" onClick={() => {
              alert('Download feature coming soon! 🎉');
            }}>
              📄 Download Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LessonComplete;