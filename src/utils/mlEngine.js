// src/utils/mlEngine.js

/**
 * Adaptive Machine Learning Engine for Dyscalculia Dashboard
 * Uses patient performance data to adjust difficulty and predict improvement
 */

// Difficulty levels
export const DIFFICULTY_LEVELS = {
  VERY_EASY: 1,
  EASY: 2,
  MEDIUM: 3,
  HARD: 4,
  VERY_HARD: 5
};

// Learning metrics
export class LearningMetrics {
  constructor() {
    this.performanceHistory = this.loadHistory();
  }

  loadHistory() {
    const saved = localStorage.getItem('learningMetrics');
    return saved ? JSON.parse(saved) : {
      sessions: [],
      currentLevel: DIFFICULTY_LEVELS.EASY,
      totalAttempts: 0,
      successRate: 0,
      improvementRate: 0,
      averageResponseTime: 0,
      strugglingAreas: [],
      strengths: []
    };
  }

  saveHistory() {
    localStorage.setItem('learningMetrics', JSON.stringify(this.performanceHistory));
  }

  // Record a session
  recordSession(sessionData) {
    const session = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      lessonType: sessionData.lessonType,
      difficulty: sessionData.difficulty,
      score: sessionData.score,
      timeSpent: sessionData.timeSpent,
      mistakes: sessionData.mistakes || [],
      successfulTasks: sessionData.successfulTasks || [],
      responseTime: sessionData.responseTime || 0
    };

    this.performanceHistory.sessions.push(session);
    this.performanceHistory.totalAttempts++;
    
    // Update metrics
    this.updateMetrics();
    this.saveHistory();
    
    return this.performanceHistory;
  }

  // Calculate success rate
  calculateSuccessRate() {
    const recentSessions = this.performanceHistory.sessions.slice(-10);
    if (recentSessions.length === 0) return 0;
    
    const totalScore = recentSessions.reduce((sum, s) => sum + s.score, 0);
    return (totalScore / recentSessions.length);
  }

  // Calculate improvement rate (comparing recent vs older sessions)
  calculateImprovementRate() {
    const sessions = this.performanceHistory.sessions;
    if (sessions.length < 4) return 0;

    const half = Math.floor(sessions.length / 2);
    const olderSessions = sessions.slice(0, half);
    const recentSessions = sessions.slice(half);

    const olderAvg = olderSessions.reduce((sum, s) => sum + s.score, 0) / olderSessions.length;
    const recentAvg = recentSessions.reduce((sum, s) => sum + s.score, 0) / recentSessions.length;

    return ((recentAvg - olderAvg) / olderAvg) * 100;
  }

  // Update all metrics
  updateMetrics() {
    this.performanceHistory.successRate = this.calculateSuccessRate();
    this.performanceHistory.improvementRate = this.calculateImprovementRate();
    this.performanceHistory.averageResponseTime = this.calculateAverageResponseTime();
    this.performanceHistory.strugglingAreas = this.identifyStrugglingAreas();
    this.performanceHistory.strengths = this.identifyStrengths();
  }

  // Calculate average response time
  calculateAverageResponseTime() {
    const sessions = this.performanceHistory.sessions.slice(-10);
    if (sessions.length === 0) return 0;
    
    const totalTime = sessions.reduce((sum, s) => sum + (s.responseTime || 0), 0);
    return totalTime / sessions.length;
  }

  // Identify areas where patient struggles
  identifyStrugglingAreas() {
    const mistakes = [];
    this.performanceHistory.sessions.forEach(session => {
      if (session.mistakes) {
        mistakes.push(...session.mistakes);
      }
    });

    // Count frequency of each mistake type
    const mistakeCounts = {};
    mistakes.forEach(mistake => {
      mistakeCounts[mistake] = (mistakeCounts[mistake] || 0) + 1;
    });

    // Return top 3 struggling areas
    return Object.entries(mistakeCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([area]) => area);
  }

  // Identify patient's strengths
  identifyStrengths() {
    const successes = [];
    this.performanceHistory.sessions.forEach(session => {
      if (session.successfulTasks) {
        successes.push(...session.successfulTasks);
      }
    });

    const successCounts = {};
    successes.forEach(task => {
      successCounts[task] = (successCounts[task] || 0) + 1;
    });

    return Object.entries(successCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([area]) => area);
  }

  // Get performance trend (improving/declining/stable)
  getPerformanceTrend() {
    const improvementRate = this.performanceHistory.improvementRate;
    
    if (improvementRate > 10) return 'improving';
    if (improvementRate < -10) return 'declining';
    return 'stable';
  }

  // Get current metrics
  getMetrics() {
    return {
      ...this.performanceHistory,
      trend: this.getPerformanceTrend(),
      sessionsCompleted: this.performanceHistory.sessions.length
    };
  }
}

// Adaptive Difficulty Engine
export class AdaptiveDifficultyEngine {
  constructor(learningMetrics) {
    this.metrics = learningMetrics;
  }

  // Predict next difficulty level based on performance
  predictNextDifficulty() {
    const successRate = this.metrics.performanceHistory.successRate;
    const currentLevel = this.metrics.performanceHistory.currentLevel;
    const trend = this.metrics.getPerformanceTrend();

    // Decision tree for difficulty adjustment
    if (successRate >= 85 && trend === 'improving') {
      // Patient doing well - increase difficulty
      return Math.min(currentLevel + 1, DIFFICULTY_LEVELS.VERY_HARD);
    } else if (successRate >= 70 && successRate < 85) {
      // Patient doing okay - maintain level
      return currentLevel;
    } else if (successRate >= 50 && successRate < 70) {
      // Patient struggling - maintain or slightly decrease
      return trend === 'declining' ? Math.max(currentLevel - 1, DIFFICULTY_LEVELS.VERY_EASY) : currentLevel;
    } else {
      // Patient struggling significantly - decrease difficulty
      return Math.max(currentLevel - 1, DIFFICULTY_LEVELS.VERY_EASY);
    }
  }

  // Generate personalized exercise based on difficulty
  generateExercise(lessonType) {
    const difficulty = this.predictNextDifficulty();
    const exercises = this.getExercisesByDifficulty(lessonType, difficulty);
    
    // Update current level
    this.metrics.performanceHistory.currentLevel = difficulty;
    this.metrics.saveHistory();
    
    return {
      exercise: exercises[Math.floor(Math.random() * exercises.length)],
      difficulty: difficulty,
      difficultyName: this.getDifficultyName(difficulty)
    };
  }

  getDifficultyName(level) {
    const names = {
      1: 'Very Easy',
      2: 'Easy',
      3: 'Medium',
      4: 'Hard',
      5: 'Very Hard'
    };
    return names[level] || 'Medium';
  }

  // Get exercises based on difficulty level
  getExercisesByDifficulty(lessonType, difficulty) {
    const exerciseBank = {
      counting: {
        1: [ // Very Easy
          { question: 'Count 1 apple', answer: 1, visual: '🍎' },
          { question: 'Count 2 balls', answer: 2, visual: '⚽⚽' }
        ],
        2: [ // Easy
          { question: 'Count 3 stars', answer: 3, visual: '⭐⭐⭐' },
          { question: 'Count 4 flowers', answer: 4, visual: '🌸🌸🌸🌸' }
        ],
        3: [ // Medium
          { question: 'Count 5 butterflies', answer: 5, visual: '🦋🦋🦋🦋🦋' },
          { question: 'How many apples? 🍎🍎🍎', answer: 3, visual: '🍎🍎🍎' }
        ],
        4: [ // Hard
          { question: 'Count quickly: ⚽⚽⚽⚽⚽⚽', answer: 6, visual: '⚽⚽⚽⚽⚽⚽' },
          { question: 'Count: 🌸🌸🌸🌸🌸🌸🌸', answer: 7, visual: '🌸🌸🌸🌸🌸🌸🌸' }
        ],
        5: [ // Very Hard
          { question: 'Count: 🦋🦋🦋🦋🦋🦋🦋🦋', answer: 8, visual: '🦋🦋🦋🦋🦋🦋🦋🦋' },
          { question: 'Count quickly: ⭐⭐⭐⭐⭐⭐⭐⭐⭐', answer: 9, visual: '⭐⭐⭐⭐⭐⭐⭐⭐⭐' }
        ]
      },
      addition: {
        1: [
          { question: '1 + 1 = ?', answer: 2, visual: '🍎 + 🍎' },
          { question: '2 + 1 = ?', answer: 3, visual: '⚽⚽ + ⚽' }
        ],
        2: [
          { question: '2 + 2 = ?', answer: 4, visual: '⚽⚽ + ⚽⚽' },
          { question: '3 + 1 = ?', answer: 4, visual: '⭐⭐⭐ + ⭐' }
        ],
        3: [
          { question: '3 + 2 = ?', answer: 5, visual: '🍎🍎🍎 + 🍎🍎' },
          { question: '4 + 1 = ?', answer: 5, visual: '🌸🌸🌸🌸 + 🌸' }
        ],
        4: [
          { question: '4 + 3 = ?', answer: 7, visual: '⚽⚽⚽⚽ + ⚽⚽⚽' },
          { question: '5 + 2 = ?', answer: 7, visual: '⭐⭐⭐⭐⭐ + ⭐⭐' }
        ],
        5: [
          { question: '6 + 3 = ?', answer: 9, visual: '🦋🦋🦋🦋🦋🦋 + 🦋🦋🦋' },
          { question: '7 + 2 = ?', answer: 9, visual: '🌸🌸🌸🌸🌸🌸🌸 + 🌸🌸' }
        ]
      },
      subtraction: {
        1: [
          { question: '2 - 1 = ?', answer: 1, visual: '⚽⚽ → ⚽' },
          { question: '3 - 1 = ?', answer: 2, visual: '⭐⭐⭐ → ⭐⭐' }
        ],
        2: [
          { question: '3 - 2 = ?', answer: 1, visual: '🍎🍎🍎 → 🍎' },
          { question: '4 - 2 = ?', answer: 2, visual: '🌸🌸🌸🌸 → 🌸🌸' }
        ],
        3: [
          { question: '5 - 2 = ?', answer: 3, visual: '⚽⚽⚽⚽⚽ → ⚽⚽⚽' },
          { question: '5 - 3 = ?', answer: 2, visual: '⭐⭐⭐⭐⭐ → ⭐⭐' }
        ],
        4: [
          { question: '7 - 3 = ?', answer: 4, visual: '🦋🦋🦋🦋🦋🦋🦋 → 🦋🦋🦋🦋' },
          { question: '8 - 4 = ?', answer: 4, visual: '🌸🌸🌸🌸🌸🌸🌸🌸 → 🌸🌸🌸🌸' }
        ],
        5: [
          { question: '9 - 5 = ?', answer: 4, visual: '⚽⚽⚽⚽⚽⚽⚽⚽⚽ → ⚽⚽⚽⚽' },
          { question: '10 - 6 = ?', answer: 4, visual: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐ → ⭐⭐⭐⭐' }
        ]
      }
    };

    return exerciseBank[lessonType]?.[difficulty] || exerciseBank.counting[2];
  }
}

// Improvement Predictor using Simple Linear Regression
export class ImprovementPredictor {
  constructor(learningMetrics) {
    this.metrics = learningMetrics;
  }

  // Predict future performance based on historical data
  predictFuturePerformance(sessionsAhead = 5) {
    const sessions = this.metrics.performanceHistory.sessions;
    if (sessions.length < 3) {
      return { prediction: 'Not enough data', confidence: 0 };
    }

    // Get recent scores
    const recentScores = sessions.slice(-10).map(s => s.score);
    
    // Simple linear regression
    const n = recentScores.length;
    const sumX = (n * (n + 1)) / 2;
    const sumY = recentScores.reduce((a, b) => a + b, 0);
    const sumXY = recentScores.reduce((sum, y, x) => sum + (x + 1) * y, 0);
    const sumX2 = (n * (n + 1) * (2 * n + 1)) / 6;

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // Predict future value
    const predictedScore = slope * (n + sessionsAhead) + intercept;
    
    // Calculate confidence (R-squared)
    const yMean = sumY / n;
    const ssTotal = recentScores.reduce((sum, y) => sum + Math.pow(y - yMean, 2), 0);
    const ssResidual = recentScores.reduce((sum, y, x) => {
      const yPred = slope * (x + 1) + intercept;
      return sum + Math.pow(y - yPred, 2);
    }, 0);
    const rSquared = 1 - (ssResidual / ssTotal);

    return {
      prediction: Math.round(Math.max(0, Math.min(100, predictedScore))),
      confidence: Math.round(rSquared * 100),
      trend: slope > 0 ? 'improving' : slope < 0 ? 'declining' : 'stable',
      slope: slope
    };
  }

  // Get personalized recommendations
  getRecommendations() {
    const metrics = this.metrics.getMetrics();
    const prediction = this.predictFuturePerformance();
    const recommendations = [];

    // Based on success rate
    if (metrics.successRate < 50) {
      recommendations.push({
        type: 'difficulty',
        message: 'We\'ve adjusted the difficulty to help you succeed',
        icon: '📉',
        priority: 'high'
      });
    }

    // Based on struggling areas
    if (metrics.strugglingAreas.length > 0) {
      recommendations.push({
        type: 'focus',
        message: `Focus on: ${metrics.strugglingAreas.join(', ')}`,
        icon: '🎯',
        priority: 'medium'
      });
    }

    // Based on trend
    if (prediction.trend === 'improving') {
      recommendations.push({
        type: 'encouragement',
        message: 'Great progress! Keep up the excellent work! 🌟',
        icon: '🎉',
        priority: 'low'
      });
    } else if (prediction.trend === 'declining') {
      recommendations.push({
        type: 'support',
        message: 'Let\'s take it slow and review basics',
        icon: '💪',
        priority: 'high'
      });
    }

    // Based on response time
    if (metrics.averageResponseTime > 5000) { // 5 seconds
      recommendations.push({
        type: 'pace',
        message: 'Take your time - accuracy is more important than speed',
        icon: '⏰',
        priority: 'low'
      });
    }

    return recommendations;
  }
}

// Export singleton instances
export const createMLEngine = () => {
  const metrics = new LearningMetrics();
  const difficultyEngine = new AdaptiveDifficultyEngine(metrics);
  const predictor = new ImprovementPredictor(metrics);

  return {
    metrics,
    difficultyEngine,
    predictor
  };
};