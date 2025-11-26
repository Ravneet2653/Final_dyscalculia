// src/components/DragDropGame.js

import React, { useState } from 'react';
import { getRandomMessage } from '../data/lessonData';

function DragDropGame({ activity, onComplete }) {
  const [droppedItems, setDroppedItems] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('item', JSON.stringify(item));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const item = JSON.parse(e.dataTransfer.getData('item'));
    
    if (!droppedItems.find(i => i.id === item.id)) {
      const newDropped = [...droppedItems, item];
      setDroppedItems(newDropped);
      
      // Check if correct number of items
      if (newDropped.length === activity.targetNumber) {
        setFeedback(getRandomMessage('correct'));
        setShowFeedback(true);
        setTimeout(() => {
          if (onComplete) onComplete(true);
        }, 2000);
      } else if (newDropped.length > activity.targetNumber) {
        setFeedback("That's too many! Try removing some.");
        setShowFeedback(true);
        setTimeout(() => setShowFeedback(false), 2000);
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleRemoveItem = (itemId) => {
    setDroppedItems(droppedItems.filter(i => i.id !== itemId));
    setShowFeedback(false);
  };

  const availableItems = activity.items.filter(
    item => !droppedItems.find(d => d.id === item.id)
  );

  return (
    <div className="drag-drop-game">
      <h3 className="game-instruction">{activity.instruction}</h3>
      
      {/* Available items to drag */}
      <div className="items-source">
        <p className="source-label">Drag from here:</p>
        <div className="items-container">
          {availableItems.map(item => (
            <div
              key={item.id}
              className="draggable-item"
              draggable
              onDragStart={(e) => handleDragStart(e, item)}
            >
              <span className="item-emoji">{item.emoji}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Drop zone */}
      <div 
        className="drop-zone"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="drop-zone-label">
          <span className="target-number">{activity.targetNumber}</span>
          <p>Drop here</p>
        </div>
        <div className="dropped-items">
          {droppedItems.map(item => (
            <div 
              key={item.id} 
              className="dropped-item"
              onClick={() => handleRemoveItem(item.id)}
            >
              <span className="item-emoji">{item.emoji}</span>
              <span className="remove-hint">✕</span>
            </div>
          ))}
        </div>
        <p className="drop-count">Count: {droppedItems.length}</p>
      </div>

      {/* Feedback message */}
      {showFeedback && (
        <div className={`feedback-message ${feedback.includes('Great') || feedback.includes('Perfect') ? 'success' : 'info'}`}>
          {feedback}
        </div>
      )}
    </div>
  );
}

export default DragDropGame;