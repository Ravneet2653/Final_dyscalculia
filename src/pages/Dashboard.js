// src/pages/Dashboard.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ScoreCard from '../components/ScoreCard';
import '../styles/Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    averageScore: 0,
    latestLevel: 'N/A',
    improvement: 0
  });

  // Load results from localStorage
  useEffect(() => {
    const savedResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
    setResults(savedResults);
    
    if (savedResults.length > 0) {
      calculateStats(savedResults);
    }
  }, []);

  // Calculate statistics
  const calculateStats = (resultsData) => {
    const totalQuizzes = resultsData.length;
    const avgScore = resultsData.reduce((sum, r) => sum + r.percentage, 0) / totalQuizzes;
    const latestLevel = resultsData[resultsData.length - 1].level;
    
    // Calculate improvement (compare first and last quiz)
    let improvement = 0;
    if (totalQuizzes > 1) {
      const firstScore = resultsData[0].percentage;
      const lastScore = resultsData[resultsData.length - 1].percentage;
      improvement = lastScore - firstScore;
    }

    setStats({
      totalQuizzes,
      averageScore: Math.round(avgScore),
      latestLevel,
      improvement: Math.round(improvement)
    });
  };

  // Delete a result
  const handleDeleteResult = (id) => {
    const updatedResults = results.filter(r => r.id !== id);
    setResults(updatedResults);
    localStorage.setItem('quizResults', JSON.stringify(updatedResults));
    if (updatedResults.length > 0) {
      calculateStats(updatedResults);
    } else {
      setStats({
        totalQuizzes: 0,
        averageScore: 0,
        latestLevel: 'N/A',
        improvement: 0
      });
    }
  };

  // Clear all results
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all quiz history?')) {
      localStorage.removeItem('quizResults');
      setResults([]);
      setStats({
        totalQuizzes: 0,
        averageScore: 0,
        latestLevel: 'N/A',
        improvement: 0
      });
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get level color
  const getLevelColor = (level) => {
    const colors = {
      'Low Risk': '#10b981',
      'Mild Concern': '#f59e0b',
      'Moderate Concern': '#f97316',
      'High Concern': '#ef4444'
    };
    return colors[level] || '#6b7280';
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Your Progress Dashboard</h1>
          <button className="take-quiz-button" onClick={() => navigate('/quiz')}>
            Take New Quiz
          </button>
        </div>

        {results.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📊</span>
            <h2>No Quiz Results Yet</h2>
            <p>Take your first assessment to start tracking your progress</p>
            <button className="cta-button" onClick={() => navigate('/quiz')}>
              Start First Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="stats-grid">
              <ScoreCard 
                title="Total Quizzes"
                value={stats.totalQuizzes}
                icon="📝"
                color="#3b82f6"
              />
              <ScoreCard 
                title="Average Score"
                value={`${stats.averageScore}%`}
                icon="📊"
                color="#8b5cf6"
              />
              <ScoreCard 
                title="Latest Assessment"
                value={stats.latestLevel}
                icon="🎯"
                color={getLevelColor(stats.latestLevel)}
              />
              <ScoreCard 
                title="Improvement"
                value={stats.improvement >= 0 ? `+${stats.improvement}%` : `${stats.improvement}%`}
                icon={stats.improvement >= 0 ? "📈" : "📉"}
                color={stats.improvement >= 0 ? "#10b981" : "#ef4444"}
              />
            </div>

            <div className="results-section">
              <div className="results-header">
                <h2>Quiz History</h2>
                <button className="clear-button" onClick={handleClearAll}>
                  Clear All
                </button>
              </div>

              <div className="results-table-container">
                <table className="results-table">
                  <thead>
                    <tr>
                      <th>Date & Time</th>
                      <th>Score</th>
                      <th>Percentage</th>
                      <th>Assessment Level</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.slice().reverse().map((result) => (
                      <tr key={result.id}>
                        <td>{formatDate(result.date)}</td>
                        <td>{result.score} / {result.maxScore}</td>
                        <td>
                          <span className="percentage-badge">
                            {result.percentage}%
                          </span>
                        </td>
                        <td>
                          <span 
                            className="level-badge" 
                            style={{ backgroundColor: getLevelColor(result.level) }}
                          >
                            {result.level}
                          </span>
                        </td>
                        <td>
                          <button 
                            className="delete-button"
                            onClick={() => handleDeleteResult(result.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;