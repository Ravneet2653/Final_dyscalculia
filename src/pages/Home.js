// src/pages/Home.js - UPDATED WITH CLICKABLE CARDS

import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Welcome to Dyscalculia Buddy</h1>
        <p className="home-subtitle">
          Your companion for understanding and managing number-related learning challenges
        </p>
        
        <div className="home-info-section">
          {/* Card 1: Self-Assessment (Quiz) */}
          <div 
            className="info-card clickable-card"
            onClick={() => navigate('/quiz')}
          >
            <span className="info-icon">📊</span>
            <h3>Self-Assessment</h3>
            <p>Take a quick quiz to understand your relationship with numbers</p>
            <button className="card-button">Start Quiz →</button>
          </div>
          
          {/* Card 2: Track Progress (Dashboard) */}
          <div 
            className="info-card clickable-card"
            onClick={() => navigate('/dashboard')}
          >
            <span className="info-icon">📈</span>
            <h3>Track Progress</h3>
            <p>Monitor your improvement over time with detailed analytics</p>
            <button className="card-button">View Dashboard →</button>
          </div>
          
          {/* Card 3: Get Recommendations (Lessons) */}
          <div 
            className="info-card clickable-card"
            onClick={() => navigate('/lessons')}
          >
            <span className="info-icon">💡</span>
            <h3>Get Recommendations</h3>
            <p>Receive personalized tips and resources for learning</p>
            <button className="card-button">Browse Lessons →</button>
          </div>
        </div>

        <div className="home-cta">
          <h2>Ready to begin?</h2>
          <p>This assessment takes about 5 minutes and helps identify potential dyscalculia indicators.</p>
          <button className="cta-button" onClick={() => navigate('/quiz')}>
            Start Assessment
          </button>
        </div>

        <div className="home-disclaimer">
          <p><strong>Note:</strong> This is a screening tool, not a diagnostic test. 
          Consult a professional for formal diagnosis.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;