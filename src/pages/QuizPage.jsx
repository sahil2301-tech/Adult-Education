import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
  LayoutDashboard,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QUIZ_QUESTIONS } from '../data/content';
import SpeakButton from '../components/SpeakButton';

export default function QuizPage() {
  const { t, addQuizResult, navigate } = useApp();

  const [category, setCategory] = useState('all'); // all | literacy | numeracy | everyday
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answersLog, setAnswersLog] = useState([]);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (category === 'all') return QUIZ_QUESTIONS.slice(0, 9);
    return QUIZ_QUESTIONS.filter((q) => q.category === category);
  }, [category]);

  const activeQ = questions[currentIdx];

  const startQuiz = () => {
    setStarted(true);
    setFinished(false);
    setCurrentIdx(0);
    setSelected(null);
    setScore(0);
    setAnswersLog([]);
  };

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const isRight = idx === activeQ.answer;
    if (isRight) setScore((s) => s + 1);
    setAnswersLog((log) => [
      ...log,
      { question: activeQ.question, chosen: activeQ.options[idx], correct: activeQ.options[activeQ.answer], isRight },
    ]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
    } else {
      addQuizResult({
        id: Date.now(),
        category,
        score,
        total: questions.length,
        date: new Date().toLocaleDateString('en-IN'),
      });
      setFinished(true);
    }
  };

  const finalPct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const getMessage = () => {
    if (finalPct === 100) return 'Outstanding! You got every single question right!';
    if (finalPct >= 80) return 'Wonderful work! Your confidence is growing fast.';
    if (finalPct >= 50) return 'Good effort! Review the answers below and try again.';
    return 'Every great learner starts with practice. Try one more time!';
  };

  return (
    <div className="page-wrapper fade-in">
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div>
            <h1>{t.pages.quizTitle}</h1>
            <p>{t.pages.quizSub}</p>
          </div>
        </div>
      </section>

      <div className="container" style={{ maxWidth: 820 }}>
        {/* Topic Selector / Start Screen */}
        {!started && !finished && (
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <Trophy size={44} style={{ color: 'var(--yellow-500)', margin: '0 auto 0.85rem' }} />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.45rem' }}>
              Choose Your Practice Topic
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Take your time. After each question, you will immediately see the correct answer and a friendly explanation.
            </p>

            <div className="grid-4" style={{ marginBottom: '1.75rem' }}>
              {[
                ['all', 'Mixed Quiz', '9 questions'],
                ['literacy', 'Literacy', '6 questions'],
                ['numeracy', 'Numeracy', '6 questions'],
                ['everyday', 'Life Skills', '6 questions'],
              ].map(([id, label, count]) => (
                <button
                  key={id}
                  id={`quiz-cat-${id}`}
                  type="button"
                  onClick={() => setCategory(id)}
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '2px solid',
                    borderColor: category === id ? 'var(--navy-900)' : 'var(--border-color)',
                    background: category === id ? 'var(--yellow-50)' : 'var(--bg-surface-alt)',
                    fontWeight: 800,
                  }}
                >
                  <div>{label}</div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginTop: 3 }}>{count}</div>
                </button>
              ))}
            </div>

            <button id="start-quiz-btn" className="btn btn-primary" onClick={startQuiz}>
              <span>Start Quiz Now</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Active Question */}
        {started && !finished && activeQ && (
          <div className="card fade-in" key={activeQ.id} style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="tag tag-yellow">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <span style={{ fontWeight: 800, color: 'var(--text-secondary)' }}>
                Score: {score}
              </span>
            </div>
            <div className="progress-track" style={{ marginBottom: '1.35rem' }}>
              <div
                className="progress-fill accent"
                style={{ width: `${((currentIdx + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1.35, flex: 1 }}>
                {activeQ.question}
              </h2>
              <SpeakButton id={`quiz-q-${activeQ.id}`} text={`${activeQ.question}. Options: ${activeQ.options.join(', ')}`} label="Listen" />
            </div>

            <div className="option-grid">
              {activeQ.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (selected !== null) {
                  if (idx === activeQ.answer) cls += ' correct';
                  else if (idx === selected) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={selected !== null}
                    onClick={() => handleSelect(idx)}
                  >
                    <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div style={{ marginTop: '1.25rem' }}>
                <div className={`feedback-banner ${selected === activeQ.answer ? 'success' : 'error'}`} role="status">
                  {selected === activeQ.answer ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
                  <div>
                    <div style={{ fontWeight: 800 }}>
                      {selected === activeQ.answer ? t.correct : t.incorrect}
                    </div>
                    <div style={{ fontSize: '0.92rem', marginTop: 2 }}>{activeQ.explanation}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.1rem' }}>
                  <button id="quiz-next-btn" className="btn btn-primary" onClick={handleNext}>
                    <span>{currentIdx + 1 < questions.length ? 'Next Question' : 'See My Score'}</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Results Summary */}
        {finished && (
          <div className="card fade-in" style={{ padding: '2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <Trophy size={54} style={{ color: 'var(--yellow-500)', margin: '0 auto 0.65rem' }} />
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
                You Scored {score} / {questions.length} ({finalPct}%)
              </h2>
              <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                {getMessage()}
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap', marginTop: '1.4rem' }}>
                <button id="quiz-retry-btn" className="btn btn-accent" onClick={startQuiz}>
                  <RotateCcw size={18} />
                  <span>Try Again</span>
                </button>
                <button className="btn btn-outline" onClick={() => { setStarted(false); setFinished(false); }}>
                  Change Topic
                </button>
                <button className="btn btn-primary" onClick={() => navigate('dashboard')}>
                  <LayoutDashboard size={18} />
                  <span>View Dashboard</span>
                </button>
              </div>
            </div>

            <h3 style={{ fontWeight: 800, marginBottom: '0.8rem' }}>Answer Review</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {answersLog.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    background: item.isRight ? 'var(--success-bg)' : 'var(--danger-bg)',
                    fontSize: '0.93rem',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: 3 }}>
                    {idx + 1}. {item.question}
                  </div>
                  <div>
                    Your answer: <strong>{item.chosen}</strong>
                    {!item.isRight && (
                      <>
                        {' '}• Correct answer: <strong>{item.correct}</strong>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
