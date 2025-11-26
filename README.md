# Dyscalculia Dashboard - Study Buddy Project

A React-based web application for assessing and tracking dyscalculia symptoms. This dashboard helps users take self-assessment quizzes and monitor their progress over time.

## 🎯 Features

- **Self-Assessment Quiz**: 8-question quiz to evaluate dyscalculia indicators
- **Progress Tracking**: Visual dashboard showing quiz history and statistics
- **Personalized Recommendations**: Based on assessment results
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Local Data Storage**: All data saved in browser (no backend required)

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js (version 14 or higher)
- npm (comes with Node.js)

## 🚀 Installation & Setup

### Step 1: Create React App
```bash
npx create-react-app dyscalculia-dashboard
cd dyscalculia-dashboard
```

### Step 2: Install Dependencies
```bash
npm install react-router-dom
```

### Step 3: Replace Files

Replace the contents of the following files with the code provided:

1. `src/data.js` - Quiz questions and assessment logic
2. `src/components/Navbar.js` - Navigation bar component
3. `src/components/ProgressBar.js` - Quiz progress indicator
4. `src/components/QuestionCard.js` - Quiz question display
5. `src/components/ScoreCard.js` - Dashboard statistics cards
6. `src/pages/Home.js` - Landing page
7. `src/pages/QuizPage.js` - Quiz interface
8. `src/pages/ResultPage.js` - Quiz results display
9. `src/pages/Dashboard.js` - Progress tracking dashboard
10. `src/App.js` - Main application component
11. `src/index.js` - Application entry point
12. `src/styles/App.css` - Main application styles
13. `src/styles/Dashboard.css` - Dashboard-specific styles
14. `public/index.html` - HTML template

### Step 4: Run the Application
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## 📁 Project Structure

```
dyscalculia-dashboard/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── ScoreCard.js
│   │   ├── QuestionCard.js
│   │   └── ProgressBar.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── QuizPage.js
│   │   ├── Dashboard.js
│   │   └── ResultPage.js
│   ├── styles/
│   │   ├── App.css
│   │   └── Dashboard.css
│   ├── App.js
│   ├── index.js
│   └── data.js
├── package.json
└── README.md
```

## 🎨 Customizing the Questionnaire

To change the quiz questions, edit `src/data.js`:

### Adding/Removing Questions

```javascript
export const quizQuestions = [
  {
    id: 1, // Unique ID
    question: "Your question text here?",
    options: [
      { text: "Answer option 1", score: 0 },
      { text: "Answer option 2", score: 1 },
      { text: "Answer option 3", score: 2 },
      { text: "Answer option 4", score: 3 }
    ]
  },
  // Add more questions...
];
```

### Scoring System

- **Score 0**: No difficulty (best answer)
- **Score 1**: Mild difficulty
- **Score 2**: Moderate difficulty
- **Score 3**: High difficulty (worst answer)

### Assessment Levels

The `getAssessmentLevel()` function automatically categorizes scores:

- **0-25%**: Low Risk
- **26-50%**: Mild Concern
- **51-75%**: Moderate Concern
- **76-100%**: High Concern

You can modify these ranges and messages in the `getAssessmentLevel()` function.

## 🔧 How It Works

### Components Explanation

1. **Navbar.js**: Navigation bar visible on all pages
2. **ProgressBar.js**: Shows quiz completion percentage
3. **QuestionCard.js**: Displays question and answer options
4. **ScoreCard.js**: Displays statistics on dashboard

### Pages Flow

```
Home → QuizPage → ResultPage → Dashboard
 ↓        ↓          ↓            ↓
Welcome  Answer   See Score   Track History
         Questions             & Progress
```

### Data Storage

- Uses browser's `localStorage` to save quiz results
- Data persists even after closing browser
- No server or database required
- Clear data using "Clear All" button on dashboard

### React Concepts Used

- **useState**: Manages component state (current question, answers, etc.)
- **useNavigate**: Navigation between pages
- **useLocation**: Pass data between pages
- **useEffect**: Load data when component mounts
- **Props**: Pass data from parent to child components

## 🎯 Usage Guide

### For Users

1. **Home Page**: Read about the assessment
2. **Take Quiz**: Answer 8 questions honestly
3. **View Results**: See your score and recommendations
4. **Dashboard**: Track progress over multiple attempts

### For Developers

- Modify questions in `src/data.js`
- Customize colors in `src/styles/App.css`
- Adjust assessment ranges in `getAssessmentLevel()` function
- Add new pages following existing pattern

## 🐛 Troubleshooting

### Common Issues

**1. App doesn't start**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm start
```

**2. Routing not working**
- Ensure `react-router-dom` is installed
- Check that `BrowserRouter` wraps the App in `App.js`

**3. Styles not loading**
- Verify CSS files are imported in components
- Check file paths are correct

**4. Data not saving**
- Check browser console for errors
- Ensure localStorage is enabled in browser
- Try clearing browser cache

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Privacy & Data

- All data stored locally in browser
- No data sent to external servers
- No tracking or analytics
- Users can clear data anytime

## 🎓 Learning Resources

**React Basics:**
- [React Official Tutorial](https://react.dev/learn)
- [React Router Documentation](https://reactrouter.com/)

**JavaScript:**
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

**CSS:**
- [CSS Tricks](https://css-tricks.com/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## 📝 License

This project is for educational purposes as part of a study buddy project.

## 👨‍💻 Author

Created as a beginner-friendly React project for learning web development.

---

**Note**: This is a screening tool, not a diagnostic instrument. Professional evaluation is recommended for accurate diagnosis.