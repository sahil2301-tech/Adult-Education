import React, { useState } from 'react';
import { Delete } from 'lucide-react';

export default function SimpleCalculator({ title = 'Everyday Calculator' }) {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingNext, setWaitingNext] = useState(false);

  const inputDigit = (digit) => {
    if (waitingNext) {
      setDisplay(String(digit));
      setWaitingNext(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingNext) {
      setDisplay('0.');
      setWaitingNext(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '−': return a - b;
      case '×': return a * b;
      case '÷': return b === 0 ? 0 : a / b;
      default: return b;
    }
  };

  const handleOp = (nextOp) => {
    const val = parseFloat(display);
    if (prev === null) {
      setPrev(val);
    } else if (operator && !waitingNext) {
      const result = Number(calculate(prev, val, operator).toFixed(4));
      setPrev(result);
      setDisplay(String(result));
    }
    setWaitingNext(true);
    setOperator(nextOp);
  };

  const handleEquals = () => {
    if (operator === null || prev === null) return;
    const val = parseFloat(display);
    const result = Number(calculate(prev, val, operator).toFixed(4));
    setDisplay(String(result));
    setPrev(null);
    setOperator(null);
    setWaitingNext(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setPrev(null);
    setOperator(null);
    setWaitingNext(false);
  };

  const handleBackspace = () => {
    if (waitingNext) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  return (
    <div className="calc-widget" aria-label={title}>
      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#f5b921', marginBottom: '0.6rem' }}>
        {title}
      </div>
      <div className="calc-display">
        <div className="calc-expr">{prev !== null && operator ? `${prev} ${operator}` : ''}</div>
        <div id="calc-screen" className="calc-value">{display}</div>
      </div>
      <div className="calc-keys">
        <button id="calc-clear" className="calc-key clear span-2" onClick={handleClear}>Clear</button>
        <button id="calc-back" className="calc-key" onClick={handleBackspace} aria-label="Backspace">
          <Delete size={18} style={{ margin: '0 auto' }} />
        </button>
        <button className="calc-key op" onClick={() => handleOp('÷')}>÷</button>

        {[7, 8, 9].map((n) => (
          <button key={n} className="calc-key" onClick={() => inputDigit(n)}>{n}</button>
        ))}
        <button className="calc-key op" onClick={() => handleOp('×')}>×</button>

        {[4, 5, 6].map((n) => (
          <button key={n} className="calc-key" onClick={() => inputDigit(n)}>{n}</button>
        ))}
        <button className="calc-key op" onClick={() => handleOp('−')}>−</button>

        {[1, 2, 3].map((n) => (
          <button key={n} className="calc-key" onClick={() => inputDigit(n)}>{n}</button>
        ))}
        <button className="calc-key op" onClick={() => handleOp('+')}>+</button>

        <button className="calc-key span-2" onClick={() => inputDigit(0)}>0</button>
        <button className="calc-key" onClick={inputDecimal}>.</button>
        <button id="calc-equals" className="calc-key op" onClick={handleEquals}>=</button>
      </div>
    </div>
  );
}
