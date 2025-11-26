


// src/components/QuestionCard.js

import React from 'react';

function QuestionCard({ question, onAnswer, selectedOption }) {
  return (
    <div className="question-card">
      <h2 className="question-text">{question.question}</h2>
      <div className="options-container">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`option-button ${selectedOption === index ? 'selected' : ''}`}
            onClick={() => onAnswer(option.score, index)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;