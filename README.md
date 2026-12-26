# Saksham – Adult Education Platform

**Building Confidence and Independence Through Foundational Learning**

An interactive, responsive, multilingual (English, Kannada, Hindi) adult education platform built with **React + Vite**, **Vanilla CSS**, and **Lucide Icons**.

## Features

- **7 Complete Pages**: Home, Literacy Learning, Numeracy Learning, Everyday Life Skills, Interactive Quiz, Learner Dashboard, and About Us.
- **Accessibility & Multilingual Controls**: English, ಕನ್ನಡ (Kannada), and हिन्दी (Hindi) language switching, Large Text mode (`A+`), High-Contrast mode, Light/Dark themes, and Web Speech API Text-to-Speech (`Read Aloud`).
- **Hands-on Practice Tools**: A–Z alphabet soundboard, medicine label explorer, public signs, ID writing practice, Indian currency counter, grocery bill calculator, household budget planner, unit converters, simple calculator, safe practice ATM simulator (`PIN: 1234`), application form trainer, savings goal planner, and daily expense tracker.
- **Progress Persistence**: Learner name, completed lessons, quiz scores, achievement badges, and daily expenses are saved in `localStorage`.

## How to Run on Your Laptop

### Requirements
- [Node.js](https://nodejs.org/) (v18 or newer recommended)

### Steps
1. Open this folder in your terminal (or VS Code integrated terminal).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in your terminal (usually `http://localhost:5173`) in your browser.

### Build for Production
```bash
npm run build
npm run preview
```

## Project Structure

```
├── index.html              # Entry HTML with Google Fonts & inline SVG favicon
├── package.json            # Dependencies & npm scripts
├── vite.config.js          # Vite configuration
├── public/
│   └── images/             # Realistic adult education photographs
└── src/
    ├── App.jsx             # Main layout & page routing
    ├── index.css           # Design system (Navy, White, Warm Yellow, Cream + Dark/HC modes)
    ├── context/
    │   └── AppContext.jsx  # State & localStorage persistence
    ├── data/
    │   ├── content.js      # Lessons, signs, currency, quiz bank, badges
    │   └── translations.js # English, Kannada, and Hindi UI strings
    ├── utils/
    │   └── speech.js       # Web Speech API text-to-speech helper
    ├── components/         # Navbar, Footer, SpeakButton, SimpleCalculator, LessonQuiz
    └── pages/              # Home, Literacy, Numeracy, EverydaySkills, Quiz, Dashboard, About
```
