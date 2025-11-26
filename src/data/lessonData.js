// src/data/lessonData.js

// Visual learning cards with numbers and objects
export const numberCards = [
  { number: 1, emoji: '🍎', name: 'apple', text: 'One apple' },
  { number: 2, emoji: '⚽', name: 'ball', text: 'Two balls' },
  { number: 3, emoji: '⭐', name: 'star', text: 'Three stars' },
  { number: 4, emoji: '🌸', name: 'flower', text: 'Four flowers' },
  { number: 5, emoji: '🦋', name: 'butterfly', text: 'Five butterflies' }
];

// Audio pronunciations (using Web Speech API)
export const speakText = (text) => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8; // Slower for clarity
    utterance.pitch = 1.1; // Slightly higher pitch
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  }
};

// Drag and drop game data
export const dragDropActivities = [
  {
    id: 1,
    instruction: 'Drag 3 apples into the basket labeled 3',
    targetNumber: 3,
    items: [
      { id: 1, emoji: '🍎' },
      { id: 2, emoji: '🍎' },
      { id: 3, emoji: '🍎' },
      { id: 4, emoji: '🍎' },
      { id: 5, emoji: '🍎' }
    ]
  },
  {
    id: 2,
    instruction: 'Drag 4 stars into the box labeled 4',
    targetNumber: 4,
    items: [
      { id: 1, emoji: '⭐' },
      { id: 2, emoji: '⭐' },
      { id: 3, emoji: '⭐' },
      { id: 4, emoji: '⭐' },
      { id: 5, emoji: '⭐' }
    ]
  }
];

// Sequence ordering game
export const sequenceActivities = [
  {
    id: 1,
    instruction: 'Arrange the numbers in correct order (1 to 5)',
    numbers: [3, 1, 5, 2, 4],
    correctOrder: [1, 2, 3, 4, 5]
  },
  {
    id: 2,
    instruction: 'Put these numbers in order from smallest to largest',
    numbers: [5, 2, 4, 1, 3],
    correctOrder: [1, 2, 3, 4, 5]
  }
];

// Quantity matching game
export const quantityActivities = [
  {
    id: 1,
    instruction: 'Click the group that has 4 objects',
    targetCount: 4,
    options: [
      { id: 1, emoji: '⚽', count: 3 },
      { id: 2, emoji: '🌸', count: 4 },
      { id: 3, emoji: '🦋', count: 5 }
    ]
  },
  {
    id: 2,
    instruction: 'Which group has exactly 2 items?',
    targetCount: 2,
    options: [
      { id: 1, emoji: '🍎', count: 2 },
      { id: 2, emoji: '⭐', count: 3 },
      { id: 3, emoji: '🌺', count: 4 }
    ]
  }
];

// Encouragement messages
export const encouragementMessages = {
  correct: [
    "Great job! 🌟",
    "You're doing amazing! ⭐",
    "Perfect! Keep going! 🎉",
    "Wonderful work! 🎊",
    "You're a star! ✨"
  ],
  tryAgain: [
    "That's okay! Try again, you can do it! 💪",
    "Almost there! Give it another try! 🌟",
    "Don't worry, let's try once more! 😊",
    "You're learning! Try again! 🌈"
  ]
};

// Get random encouragement message
export const getRandomMessage = (type) => {
  const messages = encouragementMessages[type];
  return messages[Math.floor(Math.random() * messages.length)];
};

// Breathing exercise settings
export const breathingExercise = {
  inhaleTime: 4000,  // 4 seconds
  holdTime: 2000,    // 2 seconds
  exhaleTime: 4000,  // 4 seconds
  cycles: 3          // Repeat 3 times
};