// src/pages/QuizPage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard';
import ProgressBar from '../components/ProgressBar';
import { quizQuestions } from '../data/quizData';


function QuizPage() {
  const navigate = useNavigate();
  
  // State management
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [totalScore, setTotalScore] = useState(0);

  // Handle answer selection
  const handleAnswer = (score, optionIndex) => {
    setSelectedOption(optionIndex);
    
    // Update answers array
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = score;
    setAnswers(newAnswers);
    
    // Update total score
    const newTotal = newAnswers.reduce((sum, val) => sum + val, 0);
    setTotalScore(newTotal);
  };

  // Go to next question
  const handleNext = () => {
    if (selectedOption === null) {
      alert('Please select an answer before continuing');
      return;
    }

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(answers[currentQuestion + 1] !== undefined ? 
        findOptionIndex(currentQuestion + 1, answers[currentQuestion + 1]) : null);
    } else {
      // Quiz complete - navigate to results
      navigate('/result', { 
        state: { 
          totalScore: totalScore,
          answers: answers 
        } 
      });
    }
  };

  // Go to previous question
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] !== undefined ? 
        findOptionIndex(currentQuestion - 1, answers[currentQuestion - 1]) : null);
    }
  };

  // Helper function to find which option was selected
  const findOptionIndex = (questionIndex, score) => {
    return quizQuestions[questionIndex].options.findIndex(opt => opt.score === score);
  };

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <ProgressBar 
          current={currentQuestion + 1} 
          total={quizQuestions.length} 
        />
        
        <QuestionCard 
          question={quizQuestions[currentQuestion]}
          onAnswer={handleAnswer}
          selectedOption={selectedOption}
        />

        <div className="quiz-navigation">
          <button 
            className="nav-button secondary"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            Previous
          </button>
          
          <button 
            className="nav-button primary"
            onClick={handleNext}
            disabled={selectedOption === null}
          >
            {currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizPage;