// src/App.js - UPDATED WITH ML ROUTES

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import Dashboard from './pages/Dashboard';
import LessonHub from './pages/LessonHub';
import CountingLesson from './pages/CountingLesson';
import LessonComplete from './pages/LessonComplete';
import AdaptiveLessonPage from './pages/AdaptiveLessonPage';
import './styles/App.css';
import './styles/MLComponents.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="main-content">
          <Routes>
            {/* Existing Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/result" element={<ResultPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            
            {/* Lesson Routes */}
            <Route path="/lessons" element={<LessonHub />} />
            <Route path="/lessons/counting" element={<CountingLesson />} />
            <Route path="/lessons/complete" element={<LessonComplete />} />
            
            {/* NEW: ML-Powered Adaptive Routes */}
            <Route path="/adaptive/:lessonType" element={<AdaptiveLessonPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;