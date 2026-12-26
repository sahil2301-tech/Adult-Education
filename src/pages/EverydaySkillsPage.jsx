import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  ShieldAlert,
  Trash2,
  Plus,
  Send,
  PiggyBank,
  FileText,
  Pill,
  Tag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BANKING_GLOSSARY, SAMPLE_MESSAGES } from '../data/content';
import SpeakButton from '../components/SpeakButton';
import LessonQuiz from '../components/LessonQuiz';

const ACTIVITIES = [
  { id: 'eve-shopping', title: '1. Shopping & Discounts', sub: 'Compare prices & save' },
  { id: 'eve-banking', title: '2. Banking & ATM Practice', sub: 'Safe ATM simulator & terms' },
  { id: 'eve-health', title: '3. Healthcare & Dosage', sub: 'Medicine schedule check' },
  { id: 'eve-forms', title: '4. Filling Out Forms', sub: 'Guided application form' },
  { id: 'eve-money', title: '5. Money Management', sub: 'Savings goal & daily tracker' },
  { id: 'eve-comm', title: '6. Communication & SMS', sub: 'Read & write messages' },
];

export default function EverydaySkillsPage() {
  const {
    t,
    completedLessons,
    toggleLessonComplete,
    markLessonComplete,
    stats,
    dailyExpenses,
    addExpense,
    removeExpense,
    learnerName,
    handleSpeak,
  } = useApp();

  const [activeIdx, setActiveIdx] = useState(0);

  // 1. Shopping Discount State
  const [origPrice, setOrigPrice] = useState(800);
  const [discPct, setDiscPct] = useState(15);

  // 2. ATM Simulator State
  const [atmStage, setAtmStage] = useState('welcome'); // welcome | pin | menu | withdraw | deposit | balance | receipt
  const [atmPin, setAtmPin] = useState('');
  const [atmError, setAtmError] = useState('');
  const [atmBalance, setAtmBalance] = useState(4500);
  const [atmLastMsg, setAtmLastMsg] = useState('');
  const [depositInput, setDepositInput] = useState('500');

  // 3. Healthcare Checklist State
  const [medChecks, setMedChecks] = useState({ morning: false, afternoon: false, night: false });

  // 4. Form Trainer State
  const [appForm, setAppForm] = useState({
    name: learnerName === 'Learner' ? '' : learnerName,
    dob: '',
    phone: '',
    address: '',
    agreed: false,
  });
  const [formResult, setFormResult] = useState(null);

  // 5. Savings & Daily Expenses State
  const [dailySave, setDailySave] = useState(50);
  const [saveGoal, setSaveGoal] = useState(3000);
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');

  // 6. Message Writer State
  const [msgText, setMsgText] = useState('Hello, I will arrive by 10 AM tomorrow. Thank you.');

  const active = ACTIVITIES[activeIdx];
  const isDone = completedLessons.includes(active.id);
  const pct = Math.round((stats.eveDone / stats.eveTotal) * 100);

  // Discount calc
  const discAmount = Math.round((origPrice * discPct) / 100);
  const finalPrice = origPrice - discAmount;

  // Expenses total
  const expenseTotal = dailyExpenses.reduce((sum, e) => sum + e.amount, 0);
  const daysToGoal = dailySave > 0 ? Math.ceil(saveGoal / dailySave) : 0;

  // ATM Handlers
  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (atmPin === '1234') {
      setAtmError('');
      setAtmStage('menu');
    } else {
      setAtmError('For this safe practice demo, please enter PIN: 1234');
    }
  };

  const handleWithdraw = (amt) => {
    if (amt > atmBalance) {
      setAtmLastMsg(`Insufficient balance. You currently have ₹${atmBalance}.`);
    } else {
      setAtmBalance((b) => b - amt);
      setAtmLastMsg(`Success! Please collect ₹${amt} cash. Remaining balance: ₹${atmBalance - amt}.`);
    }
    setAtmStage('receipt');
  };

  const handleDeposit = () => {
    const amt = Math.max(0, Number(depositInput) || 0);
    if (amt <= 0) return;
    setAtmBalance((b) => b + amt);
    setAtmLastMsg(`Success! ₹${amt} deposited. New balance: ₹${atmBalance + amt}.`);
    setAtmStage('receipt');
  };

  const resetAtm = () => {
    setAtmStage('welcome');
    setAtmPin('');
    setAtmError('');
    setAtmLastMsg('');
  };

  // Form Trainer Submit
  const handleFormCheck = (e) => {
    e.preventDefault();
    const missing = [];
    if (!appForm.name.trim()) missing.push('Full Name');
    if (!appForm.dob) missing.push('Date of Birth');
    if (!/^\d{10}$/.test(appForm.phone)) missing.push('10-digit Mobile Number');
    if (!appForm.address.trim()) missing.push('Home Address');
    if (!appForm.agreed) missing.push('Declaration Checkbox');
    if (missing.length > 0) {
      setFormResult({ ok: false, msg: `Please complete: ${missing.join(', ')}.` });
    } else {
      setFormResult({ ok: true, msg: 'Excellent! Every field on your practice form is filled correctly and clearly.' });
      markLessonComplete('eve-forms');
    }
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!expTitle.trim() || !Number(expAmount)) return;
    addExpense(expTitle, expAmount);
    setExpTitle('');
    setExpAmount('');
  };

  return (
    <div className="page-wrapper fade-in">
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div>
            <h1>{t.pages.everydayTitle}</h1>
            <p>{t.pages.everydaySub}</p>
          </div>
          <div className="banner-progress-box">
            <span>Life Skills Progress</span>
            <strong>
              {stats.eveDone} / {stats.eveTotal} Activities ({pct}%)
            </strong>
            <div className="progress-track" style={{ marginTop: '0.45rem', background: 'rgba(255,255,255,0.2)' }}>
              <div className="progress-fill accent" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div className="container learning-layout">
        <aside className="lesson-list" aria-label="Everyday life skills activities">
          {ACTIVITIES.map((act, idx) => {
            const done = completedLessons.includes(act.id);
            return (
              <button
                key={act.id}
                id={`tab-${act.id}`}
                className={`lesson-tab ${idx === activeIdx ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <div className="lesson-tab-num">
                  {done ? <CheckCircle2 size={18} /> : idx + 1}
                </div>
                <div className="lesson-tab-info">
                  <span className="lesson-tab-title">{act.title}</span>
                  <span className="lesson-tab-sub">{act.sub}</span>
                </div>
              </button>
            );
          })}
        </aside>

        <main className="lesson-panel fade-in" key={active.id}>
          <div className="lesson-panel-header">
            <div>
              <span className="eyebrow">Activity {activeIdx + 1} of {ACTIVITIES.length}</span>
              <h2>{active.title}</h2>
              <p>{active.sub}</p>
            </div>
            <SpeakButton id={active.id} text={`${active.title}. ${active.sub}. Practice confidently step by step.`} />
          </div>

          {/* 1. SHOPPING */}
          {active.id === 'eve-shopping' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Shops often show boards like <strong>10% OFF</strong> or <strong>20% OFF</strong>. Move the controls below to calculate exactly how much money you save!
              </p>
              <div className="grid-2">
                <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <div className="form-group">
                    <label htmlFor="shop-price">Original Price (MRP) in ₹</label>
                    <input
                      id="shop-price"
                      className="form-input"
                      type="number"
                      min="0"
                      value={origPrice}
                      onChange={(e) => setOrigPrice(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="shop-disc">Discount Offer: <strong>{discPct}% OFF</strong></label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.25rem' }}>
                      {[5, 10, 15, 20, 25, 50].map((p) => (
                        <button
                          key={p}
                          type="button"
                          className={`btn btn-sm ${discPct === p ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => setDiscPct(p)}
                        >
                          {p}%
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card" style={{ borderColor: 'var(--yellow-400)', background: 'var(--yellow-50)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontWeight: 800 }}>
                    <Tag size={18} /> Smart Shopper Summary
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Original Price</span><strong>₹{origPrice}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                      <span>You Save ({discPct}%)</span><strong>− ₹{discAmount}</strong>
                    </div>
                    <div style={{ height: 1, background: 'var(--border-strong)' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: 800 }}>
                      <span>Final Price to Pay</span><span id="shop-final-price">₹{finalPrice}</span>
                    </div>
                  </div>
                </div>
              </div>

              <LessonQuiz
                id="eve-shop-q"
                question="A cooking pot costs ₹1,000 with a 20% discount. How much do you pay?"
                options={['₹700', '₹800', '₹900', '₹980']}
                answerIndex={1}
                explanation="20% of ₹1,000 is ₹200 off. ₹1,000 − ₹200 = ₹800."
                onPassed={() => markLessonComplete('eve-shopping')}
              />
            </div>
          )}

          {/* 2. BANKING & ATM SIMULATOR */}
          {active.id === 'eve-banking' && (
            <div>
              <div className="grid-2" style={{ alignItems: 'start', marginBottom: '1.5rem' }}>
                <div className="atm-machine" aria-label="Safe practice ATM simulator">
                  <div className="atm-screen">
                    <div className="atm-screen-header">
                      <span>SAKSHAM PRACTICE ATM</span>
                      <span>DEMO ONLY</span>
                    </div>

                    {atmStage === 'welcome' && (
                      <div style={{ textAlign: 'center', margin: '1rem 0' }}>
                        <CreditCard size={46} style={{ color: '#f5b921', margin: '0 auto 0.75rem' }} />
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                          Welcome to Practice ATM
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: '#cfe0f5', marginBottom: '1.1rem' }}>
                          Learn safely without real money. Demo PIN is <strong>1234</strong>.
                        </p>
                        <button
                          id="atm-insert-card"
                          type="button"
                          className="btn btn-accent btn-sm"
                          onClick={() => setAtmStage('pin')}
                        >
                          Insert Practice Card
                        </button>
                      </div>
                    )}

                    {atmStage === 'pin' && (
                      <form onSubmit={handlePinSubmit}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.65rem' }}>
                          Enter your 4-digit PIN (use 1234)
                        </h3>
                        <input
                          id="atm-pin-input"
                          type="password"
                          maxLength={4}
                          className="form-input"
                          style={{ color: '#0f2544', textAlign: 'center', fontSize: '1.35rem', letterSpacing: '0.4em', marginBottom: '0.6rem' }}
                          value={atmPin}
                          onChange={(e) => setAtmPin(e.target.value.replace(/\D/g, ''))}
                          placeholder="••••"
                        />
                        {atmError && <p style={{ color: '#fca5a5', fontSize: '0.84rem', marginBottom: '0.5rem' }}>{atmError}</p>}
                        <div className="atm-actions">
                          <button type="button" className="atm-btn" onClick={resetAtm}>Cancel</button>
                          <button id="atm-submit-pin" type="submit" className="atm-btn" style={{ background: '#f5b921', color: '#081526' }}>
                            Enter PIN
                          </button>
                        </div>
                      </form>
                    )}

                    {atmStage === 'menu' && (
                      <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Please select a service:</h3>
                        <div className="atm-actions">
                          <button id="atm-check-bal" type="button" className="atm-btn" onClick={() => setAtmStage('balance')}>Check Balance</button>
                          <button id="atm-withdraw-btn" type="button" className="atm-btn" onClick={() => setAtmStage('withdraw')}>Withdraw Cash</button>
                          <button type="button" className="atm-btn" onClick={() => setAtmStage('deposit')}>Deposit Cash</button>
                          <button type="button" className="atm-btn" onClick={resetAtm}>Exit Safely</button>
                        </div>
                      </div>
                    )}

                    {atmStage === 'balance' && (
                      <div>
                        <div style={{ fontSize: '0.88rem', color: '#cfe0f5' }}>Available Account Balance</div>
                        <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#f5b921', margin: '0.5rem 0' }}>
                          ₹{atmBalance.toLocaleString('en-IN')}
                        </div>
                        <div className="atm-actions">
                          <button type="button" className="atm-btn" onClick={() => setAtmStage('menu')}>Back to Menu</button>
                          <button type="button" className="atm-btn" onClick={resetAtm}>Take Card & Exit</button>
                        </div>
                      </div>
                    )}

                    {atmStage === 'withdraw' && (
                      <div>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Choose withdrawal amount:</h3>
                        <div className="atm-actions">
                          {[200, 500, 1000, 2000].map((amt) => (
                            <button key={amt} type="button" className="atm-btn" onClick={() => handleWithdraw(amt)}>
                              ₹{amt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {atmStage === 'deposit' && (
                      <div>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>Enter amount to deposit (₹):</h3>
                        <input
                          type="number"
                          className="form-input"
                          style={{ color: '#0f2544', marginBottom: '0.6rem' }}
                          value={depositInput}
                          onChange={(e) => setDepositInput(e.target.value)}
                        />
                        <div className="atm-actions">
                          <button type="button" className="atm-btn" onClick={() => setAtmStage('menu')}>Back</button>
                          <button type="button" className="atm-btn" style={{ background: '#f5b921', color: '#081526' }} onClick={handleDeposit}>Confirm</button>
                        </div>
                      </div>
                    )}

                    {atmStage === 'receipt' && (
                      <div>
                        <p style={{ fontSize: '0.96rem', fontWeight: 600, color: '#bbf7d0', marginBottom: '0.9rem' }}>
                          {atmLastMsg}
                        </p>
                        <div className="atm-actions">
                          <button type="button" className="atm-btn" onClick={() => setAtmStage('menu')}>Another Service</button>
                          <button type="button" className="atm-btn" onClick={resetAtm}>Take Card & Exit</button>
                        </div>
                      </div>
                    )}

                    <div style={{ fontSize: '0.74rem', color: '#a8c2e0', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <ShieldAlert size={14} /> Cover the keypad when entering your real PIN.
                    </div>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Important Banking Words</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {BANKING_GLOSSARY.map((g) => (
                      <div
                        key={g.term}
                        style={{
                          background: 'var(--bg-surface-alt)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.75rem 0.9rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem' }}>
                          <strong>{g.term}</strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {g.hi} • {g.kn}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 2 }}>{g.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <LessonQuiz
                id="eve-bank-q"
                question="What should you do when typing your secret PIN at an ATM?"
                options={['Say it loudly', 'Cover the keypad with your other hand', 'Write it on your card', 'Ask a stranger to type it']}
                answerIndex={1}
                explanation="Always shield the keypad so nobody can see your secret 4-digit PIN."
                onPassed={() => markLessonComplete('eve-banking')}
              />
            </div>
          )}

          {/* 3. HEALTHCARE */}
          {active.id === 'eve-health' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Doctor’s prescription slips often use three simple time slots: <strong>1 – 0 – 1</strong> (Morning – Afternoon – Night). Tick each box below to practice tracking daily doses safely:
              </p>
              <div className="card" style={{ background: 'var(--bg-surface-alt)', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, marginBottom: '0.85rem' }}>
                  <Pill size={20} style={{ color: 'var(--yellow-600)' }} /> Sample Schedule: Vitamin D / Paracetamol (After Food)
                </div>
                <div className="grid-3">
                  {[
                    ['morning', 'Morning (8:00 AM)', '1 Tablet after breakfast'],
                    ['afternoon', 'Afternoon (1:30 PM)', 'No tablet (0)'],
                    ['night', 'Night (8:30 PM)', '1 Tablet after dinner'],
                  ].map(([k, title, desc]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setMedChecks((c) => ({ ...c, [k]: !c[k] }))}
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-sm)',
                        textAlign: 'left',
                        background: medChecks[k] ? 'var(--success-bg)' : 'var(--bg-surface)',
                        border: '2px solid',
                        borderColor: medChecks[k] ? 'var(--success)' : 'var(--border-color)',
                      }}
                    >
                      <div style={{ fontWeight: 800 }}>{medChecks[k] ? '✓ ' : '○ '}{title}</div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 4 }}>{desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <LessonQuiz
                id="eve-health-q"
                question="A pharmacist writes “1 – 0 – 1” on a medicine strip. How many tablets do you take each day?"
                options={['1 tablet', '2 tablets (Morning & Night)', '3 tablets', 'Zero tablets']}
                answerIndex={1}
                explanation="1 (Morning), 0 (Afternoon), 1 (Night) means 2 tablets per day."
                onPassed={() => markLessonComplete('eve-health')}
              />
            </div>
          )}

          {/* 4. FORMS */}
          {active.id === 'eve-forms' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Practice filling out a simple community service application form. We will check every field for you!
              </p>
              <form className="card" style={{ background: 'var(--bg-surface-alt)' }} onSubmit={handleFormCheck}>
                <h3 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <FileText size={19} /> Sample Application Form
                </h3>
                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="af-name">Full Name (Block Letters)</label>
                    <input
                      id="af-name"
                      className="form-input"
                      type="text"
                      placeholder="SITA DEVI"
                      value={appForm.name}
                      onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="af-dob">Date of Birth</label>
                    <input
                      id="af-dob"
                      className="form-input"
                      type="date"
                      value={appForm.dob}
                      onChange={(e) => setAppForm({ ...appForm, dob: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="af-phone">Mobile Number (10 digits)</label>
                    <input
                      id="af-phone"
                      className="form-input"
                      type="tel"
                      maxLength={10}
                      placeholder="9845012345"
                      value={appForm.phone}
                      onChange={(e) => setAppForm({ ...appForm, phone: e.target.value.replace(/\D/g, '') })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="af-address">Home Address</label>
                    <input
                      id="af-address"
                      className="form-input"
                      type="text"
                      placeholder="12 Main Road, Mysuru"
                      value={appForm.address}
                      onChange={(e) => setAppForm({ ...appForm, address: e.target.value })}
                    />
                  </div>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontWeight: 600, margin: '0.5rem 0 1rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    style={{ width: 20, height: 20 }}
                    checked={appForm.agreed}
                    onChange={(e) => setAppForm({ ...appForm, agreed: e.target.checked })}
                  />
                  <span>I confirm the information written above is true.</span>
                </label>
                <button type="submit" className="btn btn-primary btn-sm">Check My Form</button>
                {formResult && (
                  <div className={`feedback-banner ${formResult.ok ? 'success' : 'error'}`}>
                    {formResult.msg}
                  </div>
                )}
              </form>
            </div>
          )}

          {/* 5. MONEY MANAGEMENT */}
          {active.id === 'eve-money' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                <h3 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                  <PiggyBank size={20} style={{ color: 'var(--yellow-600)' }} /> Savings Goal Planner
                </h3>
                <div className="form-group">
                  <label htmlFor="save-daily">Amount Saved Every Day (₹)</label>
                  <input
                    id="save-daily"
                    className="form-input"
                    type="number"
                    min="5"
                    value={dailySave}
                    onChange={(e) => setDailySave(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="save-goal">Target Goal (₹)</label>
                  <input
                    id="save-goal"
                    className="form-input"
                    type="number"
                    min="50"
                    value={saveGoal}
                    onChange={(e) => setSaveGoal(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
                <div className="feedback-banner success">
                  <div>
                    Saving <strong>₹{dailySave}/day</strong> reaches <strong>₹{saveGoal.toLocaleString('en-IN')}</strong> in{' '}
                    <strong>{daysToGoal} days</strong> (≈ {(daysToGoal / 30).toFixed(1)} months)!
                  </div>
                </div>
                <div style={{ marginTop: '0.8rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  In 1 full year (365 days), you will save <strong>₹{(dailySave * 365).toLocaleString('en-IN')}</strong>.
                </div>
              </div>

              <div className="card">
                <h3 style={{ fontWeight: 800, marginBottom: '0.65rem' }}>Daily Expense Tracker</h3>
                <form onSubmit={handleAddExpense} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
                  <input
                    className="form-input"
                    style={{ flex: '1 1 140px' }}
                    placeholder="Item (e.g., Tea, Rice)"
                    value={expTitle}
                    onChange={(e) => setExpTitle(e.target.value)}
                  />
                  <input
                    className="form-input"
                    style={{ width: 95 }}
                    type="number"
                    min="1"
                    placeholder="₹"
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Plus size={16} /> Add
                  </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '0.85rem' }}>
                  {dailyExpenses.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.55rem 0.7rem',
                        background: 'var(--bg-surface-alt)',
                        borderRadius: '8px',
                      }}
                    >
                      <div>
                        <strong>{item.title}</strong>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: 8 }}>{item.date}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <strong>₹{item.amount}</strong>
                        <button
                          type="button"
                          onClick={() => removeExpense(item.id)}
                          aria-label={`Delete ${item.title}`}
                          style={{ color: 'var(--danger)' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', borderTop: '2px solid var(--border-color)', paddingTop: '0.6rem' }}>
                  <span>Total Recorded</span>
                  <span>₹{expenseTotal}</span>
                </div>
              </div>
            </div>
          )}

          {/* 6. COMMUNICATION */}
          {active.id === 'eve-comm' && (
            <div>
              <h3 style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Reading Common Messages Safely</h3>
              <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
                {SAMPLE_MESSAGES.map((m) => (
                  <div key={m.id} className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                      <span className="tag tag-yellow">{m.sender}</span>
                      <SpeakButton id={`sms-${m.id}`} text={`${m.sender}. ${m.text}`} label="Read" />
                    </div>
                    <p style={{ fontWeight: 600, marginBottom: '0.45rem' }}>“{m.text}”</p>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{m.lesson}</p>
                  </div>
                ))}
              </div>

              <div className="card">
                <h3 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <Send size={18} /> Practice Writing a Simple Message
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setMsgText('Good morning. I am running 10 minutes late. Please wait for me.')}
                  >
                    Running Late
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setMsgText('Hello doctor, I would like to book an appointment for tomorrow morning.')}
                  >
                    Clinic Booking
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setMsgText('Please send me the grocery list on WhatsApp. Thank you!')}
                  >
                    Grocery Request
                  </button>
                </div>
                <textarea
                  className="form-input"
                  rows={3}
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  aria-label="Practice message box"
                />
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                  <SpeakButton id="practice-sms-read" text={msgText} label="Listen to My Message" />
                  <button
                    type="button"
                    className="btn btn-sm btn-success"
                    onClick={() => {
                      markLessonComplete('eve-comm');
                      handleSpeak('msg-saved', 'Well written! Your message sounds clear and polite.');
                    }}
                  >
                    <CheckCircle2 size={16} /> Save & Complete Practice
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Footer Controls */}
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
                  id={`complete-${active.id}`}
                  type="button"
                  className="btn btn-sm btn-accent"
                  onClick={() => markLessonComplete(active.id)}
                >
                  <CheckCircle2 size={16} />
                  <span>{t.markComplete}</span>
                </button>
              ) : (
                <>
                  <span
                    id={`complete-${active.id}`}
                    className="btn btn-sm btn-success"
                    style={{ cursor: 'default' }}
                  >
                    <CheckCircle2 size={16} />
                    <span>{t.completed}</span>
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => toggleLessonComplete(active.id)}
                  >
                    Undo
                  </button>
                </>
              )}
            </div>
            {activeIdx < ACTIVITIES.length - 1 && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveIdx((i) => Math.min(ACTIVITIES.length - 1, i + 1))}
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
