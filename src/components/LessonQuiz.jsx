import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LessonQuiz({ id, question, options, answerIndex, explanation, onPassed }) {
  const { t } = useApp();
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = checked && selected === answerIndex;

  const handleSelect = (idx) => {
    setSelected(idx);
    setChecked(true);
    if (idx === answerIndex && onPassed) {
      onPassed();
    }
  };

  const reset = () => {
    setSelected(null);
    setChecked(false);
  };

  return (
    <div className="exercise-box" id={`exercise-${id}`}>
      <h3>
        <Sparkles size={18} style={{ color: 'var(--yellow-500)' }} aria-hidden="true" />
        <span>Quick Practice Exercise</span>
      </h3>
      <p style={{ fontWeight: 600, marginBottom: '0.35rem' }}>{question}</p>

      <div className="option-grid">
        {options.map((opt, idx) => {
          let cls = 'option-btn';
          if (checked) {
            if (idx === answerIndex) cls += ' correct';
            else if (idx === selected) cls += ' wrong';
          } else if (selected === idx) {
            cls += ' selected';
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              onClick={() => handleSelect(idx)}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {checked && (
        <div className={`feedback-banner ${isCorrect ? 'success' : 'error'}`} role="status">
          {isCorrect ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
          <div style={{ flex: 1 }}>
            <div>
              {isCorrect ? t.correct : t.incorrect}
              {isCorrect && onPassed && (
                <span style={{ fontWeight: 700, marginLeft: 6 }}>Lesson marked complete!</span>
              )}
            </div>
            {explanation && (
              <div style={{ fontWeight: 500, fontSize: '0.9rem', marginTop: 2 }}>{explanation}</div>
            )}
          </div>
          {!isCorrect && (
            <button type="button" className="btn btn-sm btn-outline" onClick={reset}>
              {t.tryAgain}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
