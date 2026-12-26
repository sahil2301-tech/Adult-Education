import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus,
  RotateCcw,
  ShoppingCart,
  Wallet,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SHOPPING_ITEMS } from '../data/content';
import SpeakButton from '../components/SpeakButton';
import SimpleCalculator from '../components/SimpleCalculator';
import LessonQuiz from '../components/LessonQuiz';

const LESSONS = [
  { id: 'num-addsub', title: 'Addition & Subtraction', sub: 'Everyday counting' },
  { id: 'num-muldiv', title: 'Multiplication & Division', sub: 'Groups & equal sharing' },
  { id: 'num-money', title: 'Money & Indian Currency', sub: 'Count notes & coins' },
  { id: 'num-bills', title: 'Shopping Bill Calculator', sub: 'Prices, totals & change' },
  { id: 'num-budget', title: 'Household Expenses', sub: 'Monthly budget planner' },
  { id: 'num-time', title: 'Time, Dates & Measurements', sub: 'Clocks, kg/g & L/mL' },
];

export default function NumeracyPage() {
  const { t, completedLessons, toggleLessonComplete, markLessonComplete, stats } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);

  // Lesson 1: Add/Sub state
  const [apples, setApples] = useState(5);
  const [extraApples, setExtraApples] = useState(3);

  // Lesson 2: Mul/Div state
  const [tableNum, setTableNum] = useState(5);

  // Lesson 3: Money builder state
  const [walletTotal, setWalletTotal] = useState(0);
  const [cashLog, setCashLog] = useState([]);

  // Lesson 4: Shopping Bill state
  const [cart, setCart] = useState({ rice: 1, milk: 2, oil: 0, dal: 0, eggs: 1, apples: 0 });
  const [paidAmount, setPaidAmount] = useState(500);
  const [discountPct, setDiscountPct] = useState(0);

  // Lesson 5: Budget Planner state
  const [budget, setBudget] = useState({
    income: 18000,
    rent: 5000,
    groceries: 4500,
    bills: 1800,
    transport: 1200,
    other: 1000,
  });

  // Lesson 6: Measurement Converter state
  const [kgInput, setKgInput] = useState(1.5);
  const [litreInput, setLitreInput] = useState(2);

  const activeLesson = LESSONS[activeIdx];
  const isDone = completedLessons.includes(activeLesson.id);
  const pct = Math.round((stats.numDone / stats.numTotal) * 100);

  // Bill computations
  const billSubtotal = SHOPPING_ITEMS.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);
  const discountVal = Math.round((billSubtotal * discountPct) / 100);
  const billFinal = billSubtotal - discountVal;
  const billChange = paidAmount - billFinal;

  // Budget computations
  const totalExpenses =
    Number(budget.rent) + Number(budget.groceries) + Number(budget.bills) + Number(budget.transport) + Number(budget.other);
  const monthlySavings = Number(budget.income) - totalExpenses;
  const spentPct = budget.income > 0 ? Math.min(100, Math.round((totalExpenses / budget.income) * 100)) : 0;

  const addMoney = (amt) => {
    setWalletTotal((v) => v + amt);
    setCashLog((log) => [...log, amt]);
  };

  return (
    <div className="page-wrapper fade-in">
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div>
            <h1>{t.pages.numeracyTitle}</h1>
            <p>{t.pages.numeracySub}</p>
          </div>
          <div className="banner-progress-box">
            <span>Numeracy Progress</span>
            <strong>
              {stats.numDone} / {stats.numTotal} Lessons ({pct}%)
            </strong>
            <div className="progress-track" style={{ marginTop: '0.45rem', background: 'rgba(255,255,255,0.2)' }}>
              <div className="progress-fill accent" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div className="container learning-layout">
        {/* Sidebar */}
        <aside className="lesson-list" aria-label="Numeracy lessons">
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

        {/* Active Lesson */}
        <main className="lesson-panel fade-in" key={activeLesson.id}>
          <div className="lesson-panel-header">
            <div>
              <span className="eyebrow">Lesson {activeIdx + 1} of {LESSONS.length}</span>
              <h2>{activeLesson.title}</h2>
              <p>{activeLesson.sub}</p>
            </div>
            <SpeakButton
              id={activeLesson.id}
              text={`${activeLesson.title}. ${activeLesson.sub}. Use the interactive tools below to practice real everyday math.`}
            />
          </div>

          {/* LESSON 1: ADDITION & SUBTRACTION */}
          {activeLesson.id === 'num-addsub' && (
            <div>
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <h3 style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Try Adding & Subtracting</h3>
                  <div className="form-group">
                    <label>First number (e.g., items in bag): <strong>{apples}</strong></label>
                    <input
                      type="range"
                      min="0"
                      max="25"
                      value={apples}
                      onChange={(e) => setApples(Number(e.target.value))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Second number (e.g., bought/used): <strong>{extraApples}</strong></label>
                    <input
                      type="range"
                      min="0"
                      max="15"
                      value={extraApples}
                      onChange={(e) => setExtraApples(Number(e.target.value))}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1rem' }}>
                    <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>ADDITION (+)</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--success)' }}>
                        {apples} + {extraApples} = {apples + extraApples}
                      </div>
                    </div>
                    <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>SUBTRACTION (−)</div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--info)' }}>
                        {apples} − {Math.min(apples, extraApples)} = {apples - Math.min(apples, extraApples)}
                      </div>
                    </div>
                  </div>
                </div>
                <SimpleCalculator title="Practice Calculator" />
              </div>

              <LessonQuiz
                id="num-addsub-q"
                question="You had ₹80 and spent ₹35 on vegetables. How much money is left?"
                options={['₹35', '₹45', '₹50', '₹55']}
                answerIndex={1}
                explanation="80 − 35 = ₹45 left in your pocket."
                onPassed={() => markLessonComplete('num-addsub')}
              />
            </div>
          )}

          {/* LESSON 2: MULTIPLICATION & DIVISION */}
          {activeLesson.id === 'num-muldiv' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
                Multiplication is fast repeated addition (e.g., 4 packets × ₹20). Division means sharing equally among people!
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`btn btn-sm ${tableNum === n ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setTableNum(n)}
                  >
                    Table of {n}
                  </button>
                ))}
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <h3 style={{ fontWeight: 800, marginBottom: '0.65rem' }}>Multiplication Table of {tableNum}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((m) => (
                      <div
                        key={m}
                        style={{
                          padding: '0.5rem 0.7rem',
                          background: 'var(--bg-surface)',
                          borderRadius: '8px',
                          border: '1px solid var(--border-color)',
                          fontWeight: 700,
                        }}
                      >
                        {tableNum} × {m} = <span style={{ color: 'var(--yellow-600)' }}>{tableNum * m}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <SimpleCalculator title="Multiply & Divide Helper" />
              </div>

              <LessonQuiz
                id="num-muldiv-q"
                question="If 3 bus tickets cost ₹15 each, how much do you pay in total?"
                options={['₹30', '₹40', '₹45', '₹60']}
                answerIndex={2}
                explanation="3 × 15 = ₹45 (15 + 15 + 15 = 45)."
                onPassed={() => markLessonComplete('num-muldiv')}
              />
            </div>
          )}

          {/* LESSON 3: MONEY & CURRENCY */}
          {activeLesson.id === 'num-money' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                Tap the Indian Rupee notes and coins below to practice counting cash!
              </p>

              <div className="card" style={{ background: 'linear-gradient(135deg, var(--navy-900), var(--navy-700))', color: '#ffffff', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ fontSize: '0.86rem', color: '#d0ddef' }}>Total Cash Counted</div>
                    <div id="money-total" style={{ fontSize: '2.35rem', fontWeight: 800, color: '#f5b921' }}>
                      ₹{walletTotal}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#d0ddef' }}>
                      {cashLog.length > 0 ? cashLog.map((v) => `₹${v}`).join(' + ') : 'Tap notes below to add them up'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm hero-btn-secondary"
                    onClick={() => { setWalletTotal(0); setCashLog([]); }}
                  >
                    <RotateCcw size={15} />
                    <span>Clear Cash</span>
                  </button>
                </div>
              </div>

              <h4 style={{ fontWeight: 700, marginBottom: '0.35rem' }}>Currency Notes</h4>
              <div className="currency-btn-grid">
                {[10, 20, 50, 100, 200, 500].map((val) => (
                  <button
                    key={val}
                    id={`add-note-${val}`}
                    type="button"
                    className={`rupee-note rupee-${val}`}
                    onClick={() => addMoney(val)}
                  >
                    + ₹{val}
                  </button>
                ))}
              </div>

              <h4 style={{ fontWeight: 700, marginTop: '0.9rem', marginBottom: '0.35rem' }}>Coins</h4>
              <div className="currency-btn-grid">
                {[1, 2, 5, 10].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className="rupee-note rupee-coin"
                    onClick={() => addMoney(val)}
                  >
                    + ₹{val} coin
                  </button>
                ))}
              </div>

              <LessonQuiz
                id="num-money-q"
                question="You have one ₹200 note, two ₹50 notes, and one ₹20 note. What is the total?"
                options={['₹270', '₹300', '₹320', '₹350']}
                answerIndex={2}
                explanation="200 + 50 + 50 + 20 = ₹320."
                onPassed={() => markLessonComplete('num-money')}
              />
            </div>
          )}

          {/* LESSON 4: SHOPPING BILL CALCULATOR */}
          {activeLesson.id === 'num-bills' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Adjust the quantities of daily grocery items to see how the shopkeeper calculates your total bill and change!
              </p>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <h3 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                    <ShoppingCart size={18} /> Daily Grocery Basket
                  </h3>
                  {SHOPPING_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.6rem 0',
                        borderBottom: '1px solid var(--border-color)',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700 }}>{item.name}</div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>₹{item.price} each</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline"
                          style={{ minWidth: 36, padding: '0 0.4rem' }}
                          onClick={() => setCart((c) => ({ ...c, [item.id]: Math.max(0, c[item.id] - 1) }))}
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <strong style={{ minWidth: 20, textAlign: 'center' }}>{cart[item.id]}</strong>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline"
                          style={{ minWidth: 36, padding: '0 0.4rem' }}
                          onClick={() => setCart((c) => ({ ...c, [item.id]: c[item.id] + 1 }))}
                          aria-label={`Add one ${item.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <h3 style={{ fontWeight: 800, marginBottom: '0.9rem' }}>Your Bill Summary</h3>
                  <div className="form-group">
                    <label htmlFor="bill-discount">Discount (%)</label>
                    <select
                      id="bill-discount"
                      className="form-input"
                      value={discountPct}
                      onChange={(e) => setDiscountPct(Number(e.target.value))}
                    >
                      <option value={0}>No Discount (0%)</option>
                      <option value={5}>5% Off</option>
                      <option value={10}>10% Off</option>
                      <option value={20}>20% Off</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="bill-paid">Cash You Give Shopkeeper (₹)</label>
                    <input
                      id="bill-paid"
                      className="form-input"
                      type="number"
                      min="0"
                      value={paidAmount}
                      onChange={(e) => setPaidAmount(Number(e.target.value) || 0)}
                    />
                  </div>

                  <div style={{ borderTop: '2px dashed var(--border-strong)', paddingTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Subtotal</span><strong>₹{billSubtotal}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                      <span>Discount ({discountPct}%)</span><strong>− ₹{discountVal}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 800 }}>
                      <span>Final Total</span><span id="bill-final-total">₹{billFinal}</span>
                    </div>
                    <div className={`feedback-banner ${billChange >= 0 ? 'success' : 'error'}`} style={{ marginTop: '0.6rem' }}>
                      {billChange >= 0
                        ? `Change to receive back: ₹${billChange}`
                        : `You need ₹${Math.abs(billChange)} more to pay this bill.`}
                    </div>
                  </div>
                </div>
              </div>

              <LessonQuiz
                id="num-bills-q"
                question="A bill is ₹260. If you hand over a ₹500 note, how much change should come back?"
                options={['₹220', '₹240', '₹260', '₹280']}
                answerIndex={1}
                explanation="500 − 260 = ₹240."
                onPassed={() => markLessonComplete('num-bills')}
              />
            </div>
          )}

          {/* LESSON 5: HOUSEHOLD EXPENSES */}
          {activeLesson.id === 'num-budget' && (
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Enter your monthly income and expenses to see how much your family can save each month:
              </p>
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <div>
                  {[
                    ['income', 'Monthly Income (₹)'],
                    ['rent', 'House Rent (₹)'],
                    ['groceries', 'Food & Groceries (₹)'],
                    ['bills', 'Electricity / Water / Mobile (₹)'],
                    ['transport', 'Bus / Auto / Fuel (₹)'],
                    ['other', 'Medicine & Other Needs (₹)'],
                  ].map(([key, label]) => (
                    <div className="form-group" key={key}>
                      <label htmlFor={`budget-${key}`}>{label}</label>
                      <input
                        id={`budget-${key}`}
                        className="form-input"
                        type="number"
                        min="0"
                        value={budget[key]}
                        onChange={(e) => setBudget({ ...budget, [key]: Math.max(0, Number(e.target.value) || 0) })}
                      />
                    </div>
                  ))}
                </div>

                <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <h3 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <Wallet size={20} /> Monthly Balance Sheet
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Total Income</span><strong>₹{budget.income.toLocaleString('en-IN')}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Total Expenses</span><strong>₹{totalExpenses.toLocaleString('en-IN')}</strong>
                    </div>
                    <div style={{ height: 1, background: 'var(--border-strong)' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 800, color: monthlySavings >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                      <span>{monthlySavings >= 0 ? 'Monthly Savings' : 'Shortfall'}</span>
                      <span>₹{Math.abs(monthlySavings).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <div className="category-meta">
                    <span>Income Spent</span>
                    <span>{spentPct}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${spentPct > 90 ? '' : 'success'}`}
                      style={{ width: `${spentPct}%`, background: spentPct > 95 ? 'var(--danger)' : undefined }}
                    />
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.9rem' }}>
                    Tip: Even saving 10% of your monthly income creates an emergency safety cushion for your family.
                  </p>
                </div>
              </div>

              <LessonQuiz
                id="num-budget-q"
                question="Why is writing down monthly expenses helpful for a family?"
                options={[
                  'It makes bills disappear',
                  'It helps you spot extra spending and plan savings',
                  'It doubles your rent',
                  'Only big companies need budgets',
                ]}
                answerIndex={1}
                explanation="Tracking expenses gives you clear control over your money every month."
                onPassed={() => markLessonComplete('num-budget')}
              />
            </div>
          )}

          {/* LESSON 6: TIME, DATES & MEASUREMENTS */}
          {activeLesson.id === 'num-time' && (
            <div>
              <div className="grid-2">
                <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <h3 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Clock size={18} /> Weight Converter (kg ↔ g)
                  </h3>
                  <div className="form-group">
                    <label htmlFor="conv-kg">Enter Kilograms (kg)</label>
                    <input
                      id="conv-kg"
                      className="form-input"
                      type="number"
                      step="0.25"
                      min="0"
                      value={kgInput}
                      onChange={(e) => setKgInput(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                  <div className="feedback-banner info">
                    <strong>{kgInput} kg = {Math.round(kgInput * 1000)} grams (g)</strong>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.6rem' }}>
                    Quick rule: 1 kg = 1000 g • ½ kg = 500 g • ¼ kg = 250 g
                  </p>
                </div>

                <div className="card" style={{ background: 'var(--bg-surface-alt)' }}>
                  <h3 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Clock size={18} /> Liquid Converter (L ↔ mL)
                  </h3>
                  <div className="form-group">
                    <label htmlFor="conv-litre">Enter Litres (L)</label>
                    <input
                      id="conv-litre"
                      className="form-input"
                      type="number"
                      step="0.25"
                      min="0"
                      value={litreInput}
                      onChange={(e) => setLitreInput(Math.max(0, Number(e.target.value) || 0))}
                    />
                  </div>
                  <div className="feedback-banner info">
                    <strong>{litreInput} L = {Math.round(litreInput * 1000)} millilitres (mL)</strong>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.6rem' }}>
                    Quick rule: 1 hour = 60 minutes • 1 week = 7 days • 1 year = 12 months
                  </p>
                </div>
              </div>

              <LessonQuiz
                id="num-time-q"
                question="A recipe asks for 500 grams of sugar. How many kilograms is that?"
                options={['¼ kg', '½ kg', '1 kg', '2 kg']}
                answerIndex={1}
                explanation="500 grams is half (½) of 1000 grams (1 kilogram)."
                onPassed={() => markLessonComplete('num-time')}
              />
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
