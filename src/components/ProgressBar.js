// src/components/ProgressBar.js

import React from 'react';

function ProgressBar({ current, total }) {
  // Calculate percentage of completion
  const percentage = (current / total) * 100;

  return (
    <div className="progress-container">
      <div className="progress-info">
        <span>Question {current} of {total}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="progress-bar-bg">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${percentage}%` }}
        >
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;