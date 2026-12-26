import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  Compass,
  HelpCircle,
  LayoutDashboard,
  Info,
  Home,
  Sun,
  Moon,
  Contrast,
  Type,
  Globe,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const {
    t,
    lang,
    setLang,
    theme,
    toggleTheme,
    highContrast,
    toggleHighContrast,
    largeText,
    toggleLargeText,
    currentPage,
    navigate,
  } = useApp();

  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'literacy', label: t.nav.literacy, icon: BookOpen },
    { id: 'numeracy', label: t.nav.numeracy, icon: Calculator },
    { id: 'everyday', label: t.nav.everyday, icon: Compass },
    { id: 'quiz', label: t.nav.quiz, icon: HelpCircle },
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'about', label: t.nav.about, icon: Info },
  ];

  const handleNav = (id) => {
    navigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Accessible Utility Bar */}
      <div className="access-bar" role="region" aria-label="Language and accessibility settings">
        <div className="container access-bar-inner">
          <span className="access-bar-note">
            <Globe size={14} aria-hidden="true" />
            {t.accessNote}
          </span>
          <div className="access-controls">
            <div className="lang-switcher" role="group" aria-label="Language selection">
              <button
                id="lang-en"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                English
              </button>
              <button
                id="lang-kn"
                className={`lang-btn ${lang === 'kn' ? 'active' : ''}`}
                onClick={() => setLang('kn')}
              >
                ಕನ್ನಡ
              </button>
              <button
                id="lang-hi"
                className={`lang-btn ${lang === 'hi' ? 'active' : ''}`}
                onClick={() => setLang('hi')}
              >
                हिन्दी
              </button>
            </div>

            <button
              id="toggle-large-text"
              className={`ctrl-btn ${largeText ? 'active' : ''}`}
              onClick={toggleLargeText}
              aria-pressed={largeText}
              title={t.largeText}
            >
              <Type size={14} aria-hidden="true" />
              <span>A+</span>
            </button>

            <button
              id="toggle-contrast"
              className={`ctrl-btn ${highContrast ? 'active' : ''}`}
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              title={t.highContrast}
            >
              <Contrast size={14} aria-hidden="true" />
              <span>{t.highContrast}</span>
            </button>

            <button
              id="toggle-theme"
              className="ctrl-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
              <span>{theme === 'light' ? t.darkMode : t.lightMode}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className="navbar">
        <div className="container navbar-inner">
          <button
            id="brand-home-btn"
            className="brand"
            onClick={() => handleNav('home')}
            aria-label={`${t.brandName} Home`}
          >
            <div className="brand-mark">
              <GraduationCap size={24} aria-hidden="true" />
            </div>
            <div className="brand-text">
              <span className="brand-name">{t.brandName}</span>
              <span className="brand-sub">{t.brandSub}</span>
            </div>
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                id={`nav-${id}`}
                className={`nav-link ${currentPage === id ? 'active' : ''}`}
                onClick={() => handleNav(id)}
                aria-current={currentPage === id ? 'page' : undefined}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <button
            id="mobile-menu-toggle"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`mobile-nav-${id}`}
              className={`nav-link ${currentPage === id ? 'active' : ''}`}
              onClick={() => handleNav(id)}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </header>
    </>
  );
}
