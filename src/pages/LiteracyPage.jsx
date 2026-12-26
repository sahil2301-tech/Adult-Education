import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Volume2,
  Pill,
  Newspaper,
  MessageSquare,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ALPHABET_DATA,
  SIMPLE_WORDS_SENTENCES,
  PUBLIC_SIGNS,
  MEDICINE_LABEL_PARTS,
  NEWS_AND_MESSAGES,
} from '../data/content';
import SpeakButton from '../components/SpeakButton';
import LessonQuiz from '../components/LessonQuiz';

const LESSONS = [
  { id: 'lit-alpha', title: 'Basic English Alphabets', sub: 'A–Z letters & sounds' },
  { id: 'lit-words', title: 'Words & Sentences', sub: 'Daily reading practice' },
  { id: 'lit-writing', title: 'Writing Your Name & Info', sub: 'Personal details card' },
  { id: 'lit-signs', title: 'Signs & Instructions', sub: 'Public boards & safety' },
  { id: 'lit-medicine', title: 'Medicine Labels', sub: 'Dosage & expiry dates' },
  { id: 'lit-news', title: 'Newspapers & Messages', sub: 'Notices & clinic SMS' },
];

export default function LiteracyPage() {
  const { t, completedLessons, toggleLessonComplete, markLessonComplete, stats, handleSpeak, learnerName, setLearnerName } = useApp();

  const [activeIdx, setActiveIdx] = useState(0);
  const [activeLetter, setActiveLetter] = useState(ALPHABET_DATA[0]);
  const [activeSign, setActiveSign] = useState(PUBLIC_SIGNS[0]);
  const [activeMedPart, setActiveMedPart] = useState(MEDICINE_LABEL_PARTS[0]);
  const [savedNotice, setSavedNotice] = useState(false);

  // Writing Practice State
  const [infoForm, setInfoForm] = useState({
    fullName: learnerName === 'Learner' ? '' : learnerName,
    city: '',
    phone: '',
    language: 'English / Kannada',
  });

  const activeLesson = LESSONS[activeIdx];
  const isDone = completedLessons.includes(activeLesson.id);
  const pct = Math.round((stats.litDone / stats.litTotal) * 100);

  const handleSaveNameToProfile = (e) => {
    e.preventDefault();
    if (infoForm.fullName.trim()) {
      setLearnerName(infoForm.fullName);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    }
  };

  return (
    <div className="page-wrapper fade-in">
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div>
            <h1>{t.pages.literacyTitle}</h1>
            <p>{t.pages.literacySub}</p>
          </div>
          <div className="banner-progress-box">
            <span>Literacy Progress</span>
            <strong>
              {stats.litDone} / {stats.litTotal} Lessons ({pct}%)
            </strong>
            <div className="progress-track" style={{ marginTop: '0.45rem', background: 'rgba(255,255,255,0.2)' }}>
              <div className="progress-fill accent" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div className="container learning-layout">
        {/* Sidebar Lesson Selector */}
        <aside className="lesson-list" aria-label="Literacy lessons">
          {LESSONS.map((lesson, idx) => {
            const done = completedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                id={`tab-${lesson.id}`}
                className={`lesson-tab ${idx === activeIdx ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <div className="lesson-tab-num">
                  {done ? <CheckCircle2 size={18} /> : idx + 1}
                </div>
                <div className="lesson-tab-info">
                  <span className="lesson-tab-title">{lesson.title}</span>
                  <span className="lesson-tab-sub">{lesson.sub}</span>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Lesson Panel */}
        <main className="lesson-panel fade-in" key={activeLesson.id}>
          <div className="lesson-panel-header">
            <div>
              <span className="eyebrow">Lesson {activeIdx + 1} of {LESSONS.length}</span>
              <h2>{activeLesson.title}</h2>
              <p>{activeLesson.sub}</p>
            </div>
            <SpeakButton
              id={activeLesson.id}
              text={`${activeLesson.title}. ${activeLesson.sub}. Practice slowly and click the buttons to hear each example aloud.`}
            />
          </div>

          {/* LESSON 1: ALPHABETS */}
          {activeLesson.id === 'lit-alpha' && (
            <div>
              <div className="alpha-spotlight">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                  <div className="alpha-spotlight-letter">
                    {activeLetter.letter} {activeLetter.lower}
                  </div>
                  <div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>
                      {activeLetter.letter} is for {activeLetter.word}
                    </div>
                    <div style={{ color: '#d7e3f3', fontSize: '0.96rem', marginTop: 2 }}>
                      Sound: <strong>“{activeLetter.sound}”</strong> • Hindi: {activeLetter.hi} • Kannada: {activeLetter.kn}
                    </div>
                    <div style={{ color: '#f9d164', marginTop: 4, fontSize: '0.95rem' }}>
                      Example: “{activeLetter.example}”
                    </div>
                  </div>
                </div>
                <SpeakButton
                  id={`alpha-${activeLetter.letter}`}
                  text={`${activeLetter.letter} for ${activeLetter.word}. ${activeLetter.example}`}
                  label="Hear Letter"
                />
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                Tap any letter below to see its everyday word, sound, Hindi/Kannada meaning, and listen to it:
              </p>

              <div className="alpha-grid">
                {ALPHABET_DATA.map((item) => (
                  <button
                    key={item.letter}
                    type="button"
                    className={`alpha-tile ${activeLetter.letter === item.letter ? 'active' : ''}`}
                    onClick={() => {
                      setActiveLetter(item);
                      handleSpeak(`tile-${item.letter}`, `${item.letter} for ${item.word}`);
                    }}
                  >
                    <span className="big-letter">{item.letter}{item.lower}</span>
                    <span className="small-word">{item.word}</span>
                  </button>
                ))}
              </div>

              <LessonQuiz
                id="lit-alpha-q"
                question="Which letter begins the word “Bank”?"
                options={['A', 'B', 'C', 'D']}
                answerIndex={1}
                explanation="B is for Bank — where you keep your savings safely."
                onPassed={() => markLessonComplete('lit-alpha')}
              />
            </div>
          )}

          {/* LESSON 2: SIMPLE WORDS & SENTENCES */}
          {activeLesson.id === 'lit-words' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Read each everyday word aloud, notice its meaning in Hindi and Kannada, and listen to the full sentence:
              </p>
              <div className="grid-2">
                {SIMPLE_WORDS_SENTENCES.map((item, idx) => (
                  <div
                    key={item.word}
                    style={{
                      background: 'var(--bg-surface-alt)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1.15rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                      <strong style={{ fontSize: '1.25rem' }}>{item.word}</strong>
                      <button
                        type="button"
                        className="btn-tts"
                        onClick={() => handleSpeak(`word-${idx}`, `${item.word}. ${item.sentence}`)}
                        aria-label={`Read ${item.word} aloud`}
                      >
                        <Volume2 size={15} />
                        <span>Listen</span>
                      </button>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      हिन्दी: {item.hi} &nbsp;|&nbsp; ಕನ್ನಡ: {item.kn}
                    </div>
                    <p style={{ fontSize: '0.98rem', fontWeight: 500 }}>“{item.sentence}”</p>
                  </div>
                ))}
              </div>

              <LessonQuiz
                id="lit-words-q"
                question="Choose the correct word to complete this sentence: “Please check the total on the grocery ______.”"
                options={['Pillow', 'Bill', 'Tree', 'Clock']}
                answerIndex={1}
                explanation="A bill shows the total price of items you bought."
                onPassed={() => markLessonComplete('lit-words')}
              />
            </div>
          )}

          {/* LESSON 3: WRITING NAME & BASIC INFO */}
          {activeLesson.id === 'lit-writing' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.15rem' }}>
                Practice typing your basic details carefully—just like on a bank slip, clinic card, or ID form. Your preview updates instantly!
              </p>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <form onSubmit={handleSaveNameToProfile}>
                  <div className="form-group">
                    <label htmlFor="lit-fullname">Full Name (First & Last)</label>
                    <input
                      id="lit-fullname"
                      className="form-input"
                      type="text"
                      placeholder="Example: Ramesh Kumar"
                      value={infoForm.fullName}
                      onChange={(e) => setInfoForm({ ...infoForm, fullName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lit-city">Town / City</label>
                    <input
                      id="lit-city"
                      className="form-input"
                      type="text"
                      placeholder="Example: Mysuru"
                      value={infoForm.city}
                      onChange={(e) => setInfoForm({ ...infoForm, city: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lit-phone">Mobile Number (10 digits)</label>
                    <input
                      id="lit-phone"
                      className="form-input"
                      type="tel"
                      maxLength={10}
                      placeholder="Example: 9876543210"
                      value={infoForm.phone}
                      onChange={(e) => setInfoForm({ ...infoForm, phone: e.target.value.replace(/\D/g, '') })}
                    />
                    <span className="form-hint">Entered: {infoForm.phone.length} / 10 digits</span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="lit-lang">Preferred Language</label>
                    <select
                      id="lit-lang"
                      className="form-input"
                      value={infoForm.language}
                      onChange={(e) => setInfoForm({ ...infoForm, language: e.target.value })}
                    >
                      <option>English</option>
                      <option>Kannada</option>
                      <option>Hindi</option>
                      <option>English / Kannada</option>
                      <option>English / Hindi</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <UserCheck size={16} />
                    <span>Save My Name to Dashboard</span>
                  </button>
                  {savedNotice && (
                    <div className="feedback-banner success" style={{ marginTop: '0.75rem' }}>
                      <CheckCircle2 size={18} />
                      <span>Great! Your name is now saved on your Learner Dashboard.</span>
                    </div>
                  )}
                </form>

                {/* Live ID Card Preview */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, var(--navy-900), var(--navy-700))',
                    color: '#ffffff',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.5rem',
                    boxShadow: 'var(--shadow-md)',
                    border: '3px solid var(--yellow-400)',
                  }}
                >
                  <div style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#f5b921', fontWeight: 700, marginBottom: '0.85rem' }}>
                    Practice Identity Card Preview
                  </div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '0.75rem' }}>
                    {infoForm.fullName || 'Your Full Name Here'}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.95rem', color: '#dce6f5' }}>
                    <div><strong>Town / City:</strong> {infoForm.city || '—'}</div>
                    <div><strong>Mobile:</strong> {infoForm.phone || '—'}</div>
                    <div><strong>Language:</strong> {infoForm.language}</div>
                  </div>
                  <div style={{ marginTop: '1.15rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.2)', fontSize: '0.84rem', color: '#f9d164' }}>
                    Tip: Always write capital letters for the first letter of your name and city.
                  </div>
                </div>
              </div>

              <LessonQuiz
                id="lit-writing-q"
                question="How many digits should a standard Indian mobile phone number have?"
                options={['6 digits', '8 digits', '10 digits', '15 digits']}
                answerIndex={2}
                explanation="Indian mobile numbers always contain 10 digits. Always double-check before submitting a form."
                onPassed={() => markLessonComplete('lit-writing')}
              />
            </div>
          )}

          {/* LESSON 4: PUBLIC SIGNS */}
          {activeLesson.id === 'lit-signs' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Click any public sign to see its meaning in English, Hindi, and Kannada and hear it read aloud:
              </p>

              <div className="grid-3" style={{ marginBottom: '1.25rem' }}>
                {PUBLIC_SIGNS.map((sign) => (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => {
                      setActiveSign(sign);
                      handleSpeak(`sign-${sign.id}`, `${sign.label}. ${sign.meaning}`);
                    }}
                    style={{
                      background: sign.bg,
                      color: sign.color,
                      padding: '1.35rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      fontWeight: 900,
                      fontSize: '1.15rem',
                      letterSpacing: '0.06em',
                      boxShadow: activeSign.id === sign.id ? '0 0 0 4px var(--yellow-400)' : 'var(--shadow-sm)',
                      transition: 'var(--transition)',
                    }}
                  >
                    {sign.label}
                  </button>
                ))}
              </div>

              <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <span className="eyebrow">Selected Sign</span>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{activeSign.label}</h3>
                    <p style={{ fontWeight: 600, marginTop: '0.25rem' }}>{activeSign.meaning}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                      हिन्दी: {activeSign.hi} &nbsp;|&nbsp; ಕನ್ನಡ: {activeSign.kn}
                    </p>
                  </div>
                  <SpeakButton id="active-sign-btn" text={`${activeSign.label}. ${activeSign.meaning}`} />
                </div>
              </div>

              <LessonQuiz
                id="lit-signs-q"
                question="What does a yellow “DANGER” sign warn you about?"
                options={['Free drinking water', 'Stay back — hazard or electricity ahead', 'Open shop', 'Way to the exit']}
                answerIndex={1}
                explanation="Yellow Danger signs warn you to keep a safe distance from electrical lines, machines, or hazards."
                onPassed={() => markLessonComplete('lit-signs')}
              />
            </div>
          )}

          {/* LESSON 5: MEDICINE LABELS */}
          {activeLesson.id === 'lit-medicine' && (
            <div>
              <div className="grid-2" style={{ alignItems: 'center', marginBottom: '1.25rem' }}>
                <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                  <img
                    src="/images/healthcare.jpg"
                    alt="Middle-aged man carefully reading a medicine bottle label at home"
                    style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem' }}>
                    <Pill size={20} style={{ color: 'var(--yellow-600)' }} />
                    Tap each part of the label to learn:
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {MEDICINE_LABEL_PARTS.map((part) => (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => {
                          setActiveMedPart(part);
                          handleSpeak(`med-${part.id}`, `${part.title}. ${part.sample}. ${part.explanation}`);
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '0.85rem 1rem',
                          borderRadius: 'var(--radius-sm)',
                          background: activeMedPart.id === part.id ? 'var(--navy-900)' : 'var(--bg-surface-alt)',
                          color: activeMedPart.id === part.id ? '#ffffff' : 'var(--text-primary)',
                          border: '2px solid',
                          borderColor: activeMedPart.id === part.id ? 'var(--yellow-400)' : 'var(--border-color)',
                        }}
                      >
                        <div style={{ fontSize: '0.78rem', opacity: 0.8, fontWeight: 700 }}>{part.title}</div>
                        <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{part.sample}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="feedback-banner info">
                <Pill size={20} />
                <div>
                  <strong>{activeMedPart.title}:</strong> {activeMedPart.explanation}
                </div>
              </div>

              <LessonQuiz
                id="lit-med-q"
                question="A medicine strip says EXP: 08/2028. What does this mean?"
                options={['Take 8 tablets daily', 'Do not use after August 2028', 'Costs ₹28', 'Only for children under 8']}
                answerIndex={1}
                explanation="EXP means Expiry Date. Always stop using medicine once its expiry month passes."
                onPassed={() => markLessonComplete('lit-medicine')}
              />
            </div>
          )}

          {/* LESSON 6: NEWSPAPERS & MESSAGES */}
          {activeLesson.id === 'lit-news' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {NEWS_AND_MESSAGES.map((item, idx) => (
                <div key={item.heading} className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
                    <span className="tag tag-yellow">
                      {idx === 0 ? <Newspaper size={14} /> : <MessageSquare size={14} />}
                      {item.type}
                    </span>
                    <SpeakButton id={`news-${idx}`} text={`${item.heading}. ${item.body}`} />
                  </div>
                  <h3 style={{ fontSize: '1.18rem', fontWeight: 800, marginBottom: '0.45rem' }}>{item.heading}</h3>
                  <p style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{item.body}</p>

                  <LessonQuiz
                    id={`lit-news-q-${idx}`}
                    question={item.question}
                    options={item.options}
                    answerIndex={item.answer}
                    explanation={item.explain}
                    onPassed={() => markLessonComplete('lit-news')}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Lesson Footer Controls */}
          <div className="lesson-panel-footer">
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft size={16} />
                <span>{t.prevLesson}</span>
              </button>
              {!isDone ? (
                <button
                  id={`complete-${activeLesson.id}`}
                  type="button"
                  className="btn btn-sm btn-accent"
                  onClick={() => markLessonComplete(activeLesson.id)}
                >
                  <CheckCircle2 size={16} />
                  <span>{t.markComplete}</span>
                </button>
              ) : (
                <>
                  <span
                    id={`complete-${activeLesson.id}`}
                    className="btn btn-sm btn-success"
                    style={{ cursor: 'default' }}
                  >
                    <CheckCircle2 size={16} />
                    <span>{t.completed}</span>
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                  >
                    Undo
                  </button>
                </>
              )}
            </div>

            {activeIdx < LESSONS.length - 1 && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveIdx((i) => Math.min(LESSONS.length - 1, i + 1))}
              >
                <span>{t.nextLesson}</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
