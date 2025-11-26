// src/components/ScoreCard.js

import React from 'react';

function ScoreCard({ title, value, icon, color }) {
  return (
    <div className="score-card" style={{ borderTopColor: color }}>
      <div className="score-card-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="score-card-content">
        <h3 className="score-card-title">{title}</h3>
        <p className="score-card-value">{value}</p>
      </div>
    </div>
  );
}

export default ScoreCard;