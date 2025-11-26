// src/components/NumberCard.js

import React from 'react';
import { speakText } from '../data/lessonData';

function NumberCard({ number, emoji, text, onSpeak }) {
  const handleClick = () => {
    speakText(text);
    if (onSpeak) onSpeak();
  };

  // Create array of emojis based on number
  const emojiArray = Array(number).fill(emoji);

  return (
    <div className="number-card" onClick={handleClick}>
      <div className="number-display">{number}</div>
      <div className="emoji-group">
        {emojiArray.map((e, index) => (
          <span key={index} className="emoji-item">
            {e}
          </span>
        ))}
      </div>
      <p className="number-text">{text}</p>
      <button className="speak-button">🔊 Listen</button>
    </div>
  );
}

export default NumberCard;