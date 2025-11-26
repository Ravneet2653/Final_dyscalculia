// src/components/MLAnalytics.js

import React, { useState, useEffect } from 'react';
import { createMLEngine } from '../utils/mlEngine';

function MLAnalytics() {
  const [mlEngine] = useState(() => createMLEngine());
  const [analytics, setAnalytics] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = () => {
    const metrics = mlEngine.metrics.getMetrics();
    const futurePerformance = mlEngine.predictor.predictFuturePerformance(5);
    const recs = mlEngine.predictor.getRecommendations();

    setAnalytics(metrics);
    setPrediction(futurePerformance);
    setRecommendations(recs);
  };

  if (!analytics) {
    return <div className="loading">Loading analytics...</div>;
  }

  const getTrendIcon = (trend) => {
    if (trend === 'improving') return '📈';
    if (trend === 'declining') return '📉';
    return '➡️';
  };

  const getTrendColor = (trend) => {
    if (trend === 'improving') return '#10b981';
    if (trend === 'declining') return '#ef4444';
    return '#f59e0b';
  };

  return (
    <div className="ml-analytics">
      <h2 className="analytics-title">🧠 AI-Powered Learning Insights</h2>

      {/* Performance Overview */}
      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <h3>Success Rate</h3>
            <p className="card-value">{Math.round(analytics.successRate)}%</p>
            <div className="progress-bar">
              <div 
                className="progress-fill success"
                style={{ width: `${analytics.successRate}%` }}
              />
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <div className="card-icon" style={{ color: getTrendColor(analytics.trend) }}>
            {getTrendIcon(analytics.trend)}
          </div>
          <div className="card-content">
            <h3>Improvement Rate</h3>
            <p className="card-value" style={{ color: getTrendColor(analytics.trend) }}>
              {analytics.improvementRate >= 0 ? '+' : ''}
              {Math.round(analytics.improvementRate)}%
            </p>
            <p className="card-subtitle">{analytics.trend}</p>
          </div>
        </div>

        <div className="analytics-card">
          <div className="card-icon">🎯</div>
          <div className="card-content">
            <h3>Sessions Completed</h3>
            <p className="card-value">{analytics.sessionsCompleted}</p>
            <p className="card-subtitle">{analytics.totalAttempts} total attempts</p>
          </div>
        </div>

        <div className="analytics-card">
          <div className="card-icon">⏱️</div>
          <div className="card-content">
            <h3>Avg Response Time</h3>
            <p className="card-value">
              {(analytics.averageResponseTime / 1000).toFixed(1)}s
            </p>
            <p className="card-subtitle">per question</p>
          </div>
        </div>
      </div>

      {/* Future Performance Prediction */}
      {prediction && prediction.confidence > 30 && (
        <div className="prediction-section">
          <h3>📮 Performance Prediction</h3>
          <div className="prediction-card">
            <div className="prediction-visual">
              <div className="prediction-meter">
                <div 
                  className="prediction-fill"
                  style={{ 
                    width: `${prediction.prediction}%`,
                    background: getTrendColor(prediction.trend)
                  }}
                />
              </div>
              <p className="prediction-label">
                Predicted Score in 5 Sessions: <strong>{prediction.prediction}%</strong>
              </p>
            </div>
            <div className="prediction-details">
              <p>Confidence: {prediction.confidence}%</p>
              <p>Trend: <span style={{ color: getTrendColor(prediction.trend) }}>
                {prediction.trend.toUpperCase()}
              </span></p>
            </div>
          </div>
        </div>
      )}

      {/* Struggling Areas & Strengths */}
      <div className="insights-grid">
        {analytics.strugglingAreas.length > 0 && (
          <div className="insight-card struggling">
            <h3>🎯 Focus Areas</h3>
            <ul>
              {analytics.strugglingAreas.map((area, index) => (
                <li key={index}>{area}</li>
              ))}
            </ul>
            <p className="insight-note">These topics need more practice</p>
          </div>
        )}

        {analytics.strengths.length > 0 && (
          <div className="insight-card strengths">
            <h3>⭐ Your Strengths</h3>
            <ul>
              {analytics.strengths.map((strength, index) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
            <p className="insight-note">You excel at these!</p>
          </div>
        )}
      </div>

      {/* AI Recommendations */}
      {recommendations.length > 0 && (
        <div className="recommendations-section">
          <h3>💡 Personalized Recommendations</h3>
          <div className="recommendations-list">
            {recommendations.map((rec, index) => (
              <div 
                key={index} 
                className={`recommendation-item priority-${rec.priority}`}
              >
                <span className="rec-icon">{rec.icon}</span>
                <div className="rec-content">
                  <p className="rec-message">{rec.message}</p>
                  <span className="rec-type">{rec.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Performance Chart */}
      {analytics.sessions.length >= 3 && (
        <div className="chart-section">
          <h3>📈 Performance Over Time</h3>
          <div className="chart-container">
            {analytics.sessions.slice(-10).map((session, index) => (
              <div key={index} className="chart-bar">
                <div 
                  className="bar-fill"
                  style={{ height: `${session.score}%` }}
                  title={`Session ${index + 1}: ${session.score}%`}
                />
                <span className="bar-label">{index + 1}</span>
              </div>
            ))}
          </div>
          <p className="chart-caption">Last 10 sessions</p>
        </div>
      )}
    </div>
  );
}

export default MLAnalytics;