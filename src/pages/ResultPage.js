// src/pages/ResultPage.js

import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
//import { getAssessmentLevel, quizQuestions } from '../data';
import { getAssessmentLevel, quizQuestions } from '../data/quizData';


function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get score from navigation state
  const { totalScore, answers } = location.state || { totalScore: 0, answers: [] };
  
  // Redirect if no score data
  useEffect(() => {
    if (!location.state) {
      navigate('/quiz');
    }
  }, [location.state, navigate]);

  // Get assessment details
  const assessment = getAssessmentLevel(totalScore);
  const maxScore = quizQuestions.length * 3;
  const percentage = Math.round((totalScore / maxScore) * 100);

  // Save result to localStorage for dashboard
  const handleSaveResult = () => {
    const existingResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
    const newResult = {
      id: Date.now(),
      date: new Date().toISOString(),
      score: totalScore,
      maxScore: maxScore,
      percentage: percentage,
      level: assessment.level,
      answersCount: answers.length
    };
    existingResults.push(newResult);
    localStorage.setItem('quizResults', JSON.stringify(existingResults));
    
    navigate('/dashboard');
  };

  return (
    <div className="result-page">
      <div className="result-container">
        <div className="result-header">
          <h1>Assessment Complete!</h1>
          <div className="result-score-circle" style={{ borderColor: assessment.color }}>
            <span className="score-percentage">{percentage}%</span>
            <span className="score-label">Score</span>
          </div>
        </div>

        <div className="result-assessment" style={{ borderLeftColor: assessment.color }}>
          <h2 style={{ color: assessment.color }}>{assessment.level}</h2>
          <p className="assessment-message">{assessment.message}</p>
        </div>

        <div className="result-details">
          <div className="detail-item">
            <span className="detail-label">Questions Answered:</span>
            <span className="detail-value">{answers.length} / {quizQuestions.length}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Total Score:</span>
            <span className="detail-value">{totalScore} / {maxScore}</span>
          </div>
        </div>

        <div className="recommendations-section">
          <h3>Recommendations:</h3>
          <ul className="recommendations-list">
            {assessment.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>

        <div className="result-actions">
          <button className="action-button secondary" onClick={() => navigate('/quiz')}>
            Retake Quiz
          </button>
          <button className="action-button primary" onClick={handleSaveResult}>
            Save & View Dashboard
          </button>
        </div>

        <div className="result-disclaimer">
          <p><strong>Important:</strong> This screening tool is for informational purposes only. 
          It is not a substitute for professional evaluation. If you have concerns, please 
          consult with an educational psychologist or learning specialist.</p>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;