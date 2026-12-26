import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LiteracyPage from './pages/LiteracyPage';
import NumeracyPage from './pages/NumeracyPage';
import EverydaySkillsPage from './pages/EverydaySkillsPage';
import QuizPage from './pages/QuizPage';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';

function AppShell() {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'literacy':
        return <LiteracyPage />;
      case 'numeracy':
        return <NumeracyPage />;
      case 'everyday':
        return <EverydaySkillsPage />;
      case 'quiz':
        return <QuizPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ flex: 1 }}>{renderPage()}</div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
