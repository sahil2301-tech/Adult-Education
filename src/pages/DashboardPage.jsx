import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  Compass,
  Trophy,
  Edit3,
  Check,
  RotateCcw,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BADGE_DEFS } from '../data/content';

export default function DashboardPage() {
  const { t, learnerName, setLearnerName, stats, quizHistory, resetProgress, navigate } = useApp();

  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(learnerName);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveName = (e) => {
    e.preventDefault();
    setLearnerName(nameDraft);
    setEditing(false);
  };

  const progressBars = [
    { id: 'literacy', label: 'Literacy Learning', icon: BookOpen, done: stats.litDone, total: stats.litTotal },
    { id: 'numeracy', label: 'Numeracy Learning', icon: Calculator, done: stats.numDone, total: stats.numTotal },
    { id: 'everyday', label: 'Everyday Life Skills', icon: Compass, done: stats.eveDone, total: stats.eveTotal },
  ];

  const unlockedCount = BADGE_DEFS.filter((b) => b.check(stats)).length;

  return (
    <div className="page-wrapper fade-in">
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div>
            <span className="eyebrow" style={{ color: '#f5b921' }}>Personal Progress</span>
            {!editing ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <h1>Hello, {learnerName}!</h1>
                <button
                  id="edit-name-btn"
                  type="button"
                  className="btn btn-sm hero-btn-secondary"
                  onClick={() => {
                    setNameDraft(learnerName);
                    setEditing(true);
                  }}
                >
                  <Edit3 size={14} /> Edit Name
                </button>
              </div>
            ) : (
              <form onSubmit={handleSaveName} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <input
                  id="dashboard-name-input"
                  className="form-input"
                  style={{ width: 240, color: '#0f2544' }}
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder="Enter your name"
                  autoFocus
                />
                <button type="submit" className="btn btn-accent btn-sm">
                  <Check size={16} /> Save
                </button>
              </form>
            )}
            <p>{t.pages.dashboardSub}</p>
          </div>
          <div className="banner-progress-box">
            <span>Overall Progress</span>
            <strong id="dashboard-overall-pct">{stats.overallPct}% Complete</strong>
            <div className="progress-track" style={{ marginTop: '0.45rem', background: 'rgba(255,255,255,0.2)' }}>
              <div className="progress-fill accent" style={{ width: `${stats.overallPct}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Top Metrics */}
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          <div className="card">
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>Lessons Completed</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: 4 }}>
              {stats.totalLessons} / {stats.maxLessons}
            </div>
          </div>
          <div className="card">
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>Quizzes Taken</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: 4 }}>{stats.quizCount}</div>
          </div>
          <div className="card">
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>Best Quiz Score</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: 4, color: 'var(--success)' }}>
              {stats.quizCount > 0 ? `${stats.bestQuizPct}%` : '—'}
            </div>
          </div>
          <div className="card">
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>Badges Earned</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: 4, color: 'var(--yellow-600)' }}>
              {unlockedCount} / {BADGE_DEFS.length}
            </div>
          </div>
        </div>

        {/* Category Progress Breakdown */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.15rem' }}>
            Learning Progress by Category
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {progressBars.map(({ id, label, icon: Icon, done, total }) => {
              const pct = Math.round((done / total) * 100);
              return (
                <div key={id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontWeight: 700 }}>
                      <Icon size={18} />
                      <span>{label}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                        {done} / {total} ({pct}%)
                      </span>
                      <button className="btn btn-sm btn-outline" onClick={() => navigate(id)}>
                        Continue <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievement Badges */}
        <div style={{ marginBottom: '2.25rem' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={22} style={{ color: 'var(--yellow-500)' }} /> Achievement Badges
          </h2>
          <div className="badge-grid">
            {BADGE_DEFS.map((b) => {
              const unlocked = b.check(stats);
              return (
                <div key={b.id} className={`badge-card ${unlocked ? 'unlocked' : 'locked'}`}>
                  <div className="badge-icon-wrap">
                    {unlocked ? <Trophy size={24} /> : <Lock size={20} />}
                  </div>
                  <h4>{b.title}</h4>
                  <p>{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quiz History */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Recent Quiz Scores</h2>
            <button className="btn btn-sm btn-accent" onClick={() => navigate('quiz')}>
              Take a Quiz
            </button>
          </div>
          {quizHistory.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>
              No quiz attempts yet. Complete a practice quiz to see your scores here!
            </p>
          ) : (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Topic</th>
                    <th>Score</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {quizHistory.map((item) => {
                    const pct = Math.round((item.score / item.total) * 100);
                    return (
                      <tr key={item.id}>
                        <td>{item.date}</td>
                        <td style={{ textTransform: 'capitalize', fontWeight: 600 }}>{item.category}</td>
                        <td>{item.score} / {item.total}</td>
                        <td>
                          <span className={`tag ${pct >= 80 ? 'tag-success' : 'tag-yellow'}`}>{pct}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Reset Progress Control */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            id="reset-progress-btn"
            className="btn btn-sm btn-danger-outline"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={15} />
            <span>Reset Saved Progress</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmReset && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="reset-title">
          <div className="modal-box">
            <h3 id="reset-title" style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              Reset all saved progress?
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.35rem' }}>
              This will clear your completed lessons, quiz scores, and expense tracker entries on this browser.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
              <button className="btn btn-sm btn-outline" onClick={() => setConfirmReset(false)}>Cancel</button>
              <button
                className="btn btn-sm"
                style={{ background: 'var(--danger)', color: '#ffffff' }}
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
