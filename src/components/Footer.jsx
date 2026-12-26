import React from 'react';
import { GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { t, navigate } = useApp();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: '#f5b921',
                  color: '#081526',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <GraduationCap size={22} aria-hidden="true" />
              </div>
              <h3 style={{ margin: 0 }}>{t.brandName}</h3>
            </div>
            <p>{t.footer.tagline}</p>
          </div>

          <div>
            <h4>{t.footer.exploreHeading}</h4>
            <div className="footer-links">
              <button className="footer-link" onClick={() => navigate('literacy')}>
                {t.nav.literacy}
              </button>
              <button className="footer-link" onClick={() => navigate('numeracy')}>
                {t.nav.numeracy}
              </button>
              <button className="footer-link" onClick={() => navigate('everyday')}>
                {t.nav.everyday}
              </button>
            </div>
          </div>

          <div>
            <h4>{t.footer.supportHeading}</h4>
            <div className="footer-links">
              <button className="footer-link" onClick={() => navigate('quiz')}>
                {t.nav.quiz}
              </button>
              <button className="footer-link" onClick={() => navigate('dashboard')}>
                {t.nav.dashboard}
              </button>
              <button className="footer-link" onClick={() => navigate('about')}>
                {t.nav.about}
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {t.footer.copyright}</span>
          <span>{t.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
