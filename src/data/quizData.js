// src/data.js

// Quiz questions for dyscalculia assessment
export const quizQuestions = [
  {
    id: 1,
    question: "How comfortable are you with basic arithmetic (addition, subtraction)?",
    options: [
      { text: "Very comfortable", score: 0 },
      { text: "Somewhat comfortable", score: 1 },
      { text: "Uncomfortable", score: 2 },
      { text: "Very uncomfortable", score: 3 }
    ]
  },
  {
    id: 2,
    question: "Do you struggle to remember phone numbers or numerical sequences?",
    options: [
      { text: "Never", score: 0 },
      { text: "Rarely", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  },
  {
    id: 3,
    question: "How difficult is it for you to tell time on an analog clock?",
    options: [
      { text: "Not difficult", score: 0 },
      { text: "Slightly difficult", score: 1 },
      { text: "Very difficult", score: 2 },
      { text: "Nearly impossible", score: 3 }
    ]
  },
  {
    id: 4,
    question: "Do you confuse mathematical symbols (+, -, ×, ÷)?",
    options: [
      { text: "Never", score: 0 },
      { text: "Rarely", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  },
  {
    id: 5,
    question: "How comfortable are you with mental math calculations?",
    options: [
      { text: "Very comfortable", score: 0 },
      { text: "Somewhat comfortable", score: 1 },
      { text: "Uncomfortable", score: 2 },
      { text: "Very uncomfortable", score: 3 }
    ]
  },
  {
    id: 6,
    question: "Do you have difficulty understanding money and making change?",
    options: [
      { text: "Never", score: 0 },
      { text: "Rarely", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  },
  {
    id: 7,
    question: "How often do you rely on fingers to count?",
    options: [
      { text: "Never", score: 0 },
      { text: "Rarely", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  },
  {
    id: 8,
    question: "Do you struggle with understanding graphs and charts?",
    options: [
      { text: "Never", score: 0 },
      { text: "Rarely", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  }
];

// Function to calculate assessment level based on total score
export const getAssessmentLevel = (totalScore) => {
  const maxScore = quizQuestions.length * 3; // Maximum possible score
  const percentage = (totalScore / maxScore) * 100;

  if (percentage <= 25) {
    return {
      level: "Low Risk",
      color: "#10b981", // green
      message: "You show minimal signs of dyscalculia. Keep practicing math skills!",
      recommendations: [
        "Continue regular math practice",
        "Try brain training games",
        "Maintain a positive attitude toward numbers"
      ]
    };
  } else if (percentage <= 50) {
    return {
      level: "Mild Concern",
      color: "#f59e0b", // orange
      message: "You show some signs that may indicate mild dyscalculia challenges.",
      recommendations: [
        "Consider using visual aids for math",
        "Practice with number games and apps",
        "Break down complex problems into smaller steps",
        "Consult an educational specialist if difficulties persist"
      ]
    };
  } else if (percentage <= 75) {
    return {
      level: "Moderate Concern",
      color: "#f97316", // dark orange
      message: "You show notable signs that may indicate dyscalculia.",
      recommendations: [
        "Seek evaluation from a learning specialist",
        "Use multi-sensory learning approaches",
        "Consider working with a math tutor",
        "Explore assistive technology tools",
        "Practice regularly with supportive guidance"
      ]
    };
  } else {
    return {
      level: "High Concern",
      color: "#ef4444", // red
      message: "You show significant signs that may indicate dyscalculia. Professional evaluation is recommended.",
      recommendations: [
        "Consult with an educational psychologist or specialist",
        "Request formal dyscalculia assessment",
        "Explore special education resources",
        "Use assistive technology and accommodations",
        "Work with specialized tutors",
        "Be patient and celebrate small victories"
      ]
    };
  }
};