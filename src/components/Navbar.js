// src/components/Navbar.js - UPDATED

import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🧮 Dyscalculia Buddy
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/lessons" className="navbar-link">📚 Lessons</Link>
          </li>
          <li className="navbar-item">
            <Link to="/quiz" className="navbar-link">📝 Quiz</Link>
          </li>
          <li className="navbar-item">
            <Link to="/dashboard" className="navbar-link">📊 Dashboard</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;