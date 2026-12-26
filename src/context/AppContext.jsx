import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { LESSON_IDS } from '../data/content';
import { speakText, stopSpeaking } from '../utils/speech';

const STORAGE_KEY = 'saksham_adult_edu_v1';

const DEFAULT_STATE = {
  learnerName: 'Learner',
  completedLessons: [],
  quizHistory: [],
  dailyExpenses: [
    { id: 1, title: 'Vegetables & Milk', amount: 120, date: 'Today' },
    { id: 2, title: 'Bus Ticket', amount: 40, date: 'Today' },
  ],
  lang: 'en',
  theme: 'light',
  highContrast: false,
  largeText: false,
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to defaults if localStorage is unavailable
    }
    return DEFAULT_STATE;
  });

  const [currentPage, setCurrentPage] = useState('home');
  const [speakingId, setSpeakingId] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Apply theme, contrast, and large-text attributes to root HTML element
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-contrast', state.highContrast ? 'high' : 'normal');
    root.setAttribute('data-large-text', state.largeText ? 'true' : 'false');
    root.setAttribute('lang', state.lang);
  }, [state.theme, state.highContrast, state.largeText, state.lang]);

  // Stop speech when navigating between pages
  const navigate = useCallback((page) => {
    stopSpeaking();
    setSpeakingId(null);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleLessonComplete = useCallback((lessonId) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  }, []);

  const markLessonComplete = useCallback((lessonId) => {
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
    });
  }, []);

  const setLearnerName = useCallback((name) => {
    setState((prev) => ({ ...prev, learnerName: name.trim() || 'Learner' }));
  }, []);

  const addQuizResult = useCallback((result) => {
    setState((prev) => ({
      ...prev,
      quizHistory: [result, ...prev.quizHistory].slice(0, 20),
    }));
  }, []);

  const addExpense = useCallback((title, amount) => {
    const num = Number(amount);
    if (!title.trim() || !num || num <= 0) return;
    setState((prev) => ({
      ...prev,
      dailyExpenses: [
        { id: Date.now(), title: title.trim(), amount: num, date: new Date().toLocaleDateString('en-IN') },
        ...prev.dailyExpenses,
      ],
    }));
  }, []);

  const removeExpense = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      dailyExpenses: prev.dailyExpenses.filter((item) => item.id !== id),
    }));
  }, []);

  const setLang = useCallback((lang) => {
    stopSpeaking();
    setSpeakingId(null);
    setState((prev) => ({ ...prev, lang }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  }, []);

  const toggleHighContrast = useCallback(() => {
    setState((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  }, []);

  const toggleLargeText = useCallback(() => {
    setState((prev) => ({ ...prev, largeText: !prev.largeText }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...prev,
      completedLessons: [],
      quizHistory: [],
      dailyExpenses: DEFAULT_STATE.dailyExpenses,
    }));
  }, []);

  const handleSpeak = useCallback(
    (id, text) => {
      if (speakingId === id) {
        stopSpeaking();
        setSpeakingId(null);
        return;
      }
      setSpeakingId(id);
      const started = speakText(text, state.lang, () => setSpeakingId(null));
      if (!started) setSpeakingId(null);
    },
    [speakingId, state.lang]
  );

  // Derived progress stats
  const litDone = LESSON_IDS.literacy.filter((id) => state.completedLessons.includes(id)).length;
  const numDone = LESSON_IDS.numeracy.filter((id) => state.completedLessons.includes(id)).length;
  const eveDone = LESSON_IDS.everyday.filter((id) => state.completedLessons.includes(id)).length;
  const totalLessons = litDone + numDone + eveDone;
  const maxLessons =
    LESSON_IDS.literacy.length + LESSON_IDS.numeracy.length + LESSON_IDS.everyday.length;
  const overallPct = Math.round((totalLessons / maxLessons) * 100);
  const bestQuizPct = state.quizHistory.reduce(
    (max, item) => Math.max(max, Math.round((item.score / item.total) * 100)),
    0
  );

  const t = TRANSLATIONS[state.lang] || TRANSLATIONS.en;

  return (
    <AppContext.Provider
      value={{
        ...state,
        t,
        currentPage,
        navigate,
        speakingId,
        handleSpeak,
        toggleLessonComplete,
        markLessonComplete,
        setLearnerName,
        addQuizResult,
        addExpense,
        removeExpense,
        setLang,
        toggleTheme,
        toggleHighContrast,
        toggleLargeText,
        resetProgress,
        stats: {
          litDone,
          litTotal: LESSON_IDS.literacy.length,
          numDone,
          numTotal: LESSON_IDS.numeracy.length,
          eveDone,
          eveTotal: LESSON_IDS.everyday.length,
          totalLessons,
          maxLessons,
          overallPct,
          quizCount: state.quizHistory.length,
          bestQuizPct,
        },
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
