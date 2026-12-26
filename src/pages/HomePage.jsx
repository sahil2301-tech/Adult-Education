import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Compass,
  ShieldCheck,
  Sparkles,
  Briefcase,
  HeartHandshake,
  Award,
  HelpCircle,
  LayoutDashboard,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SpeakButton from '../components/SpeakButton';

export default function HomePage() {
  const { t, navigate, stats, learnerName } = useApp();

  const categories = [
    {
      id: 'literacy',
      title: t.home.literacyCardTitle,
      desc: t.home.literacyCardDesc,
      image: '/images/literacy.jpg',
      alt: 'Adult woman confidently reading and writing in a sunlit room',
      icon: BookOpen,
      done: stats.litDone,
      total: stats.litTotal,
    },
    {
      id: 'numeracy',
      title: t.home.numeracyCardTitle,
      desc: t.home.numeracyCardDesc,
      image: '/images/numeracy.jpg',
      alt: 'Adult man using a calculator to plan household expenses',
      icon: Calculator,
      done: stats.numDone,
      total: stats.numTotal,
    },
    {
      id: 'everyday',
      title: t.home.everydayCardTitle,
      desc: t.home.everydayCardDesc,
      image: '/images/everyday.jpg',
      alt: 'Smiling adult woman checking her bank passbook and phone near an ATM',
      icon: Compass,
      done: stats.eveDone,
      total: stats.eveTotal,
    },
  ];

  const benefits = [
    { icon: Sparkles, title: t.home.b1Title, desc: t.home.b1Desc },
    { icon: ShieldCheck, title: t.home.b2Title, desc: t.home.b2Desc },
    { icon: Briefcase, title: t.home.b3Title, desc: t.home.b3Desc },
    { icon: HeartHandshake, title: t.home.b4Title, desc: t.home.b4Desc },
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <h1>{t.home.heroTitle}</h1>
            <p className="hero-subtitle">{t.home.heroSubtitle}</p>

            <div className="hero-actions">
              <button
                id="hero-start-learning"
                className="btn btn-accent"
                onClick={() => navigate('literacy')}
              >
                <span>{t.startLearning}</span>
                <ArrowRight size={19} aria-hidden="true" />
              </button>
              <button
                id="hero-explore-courses"
                className="btn hero-btn-secondary"
                onClick={() => {
                  const el = document.getElementById('categories-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{t.exploreCourses}</span>
              </button>
              <SpeakButton
                id="home-hero-speak"
                text={`${t.home.heroTitle}. ${t.home.heroSubtitle}`}
              />
            </div>

            <div className="hero-highlights">
              <div className="hero-highlight">
                <strong>{t.home.stat1Num}</strong>
                <span>{t.home.stat1Label}</span>
              </div>
              <div className="hero-highlight">
                <strong>{t.home.stat2Num}</strong>
                <span>{t.home.stat2Label}</span>
              </div>
              <div className="hero-highlight">
                <strong>{t.home.stat3Num}</strong>
                <span>{t.home.stat3Label}</span>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-image-frame">
              <img
                src="/images/hero-learners.jpg"
                alt="Group of smiling Indian adult learners studying together with notebooks and a tablet"
              />
            </div>
            <div className="hero-float-card">
              <div className="hero-float-icon">
                <Award size={24} aria-hidden="true" />
              </div>
              <div>
                <strong>
                  {stats.totalLessons > 0
                    ? `Welcome back, ${learnerName}`
                    : t.home.floatTitle}
                </strong>
                <span>
                  {stats.totalLessons > 0
                    ? `${stats.totalLessons}/${stats.maxLessons} lessons completed (${stats.overallPct}%)`
                    : t.home.floatSub}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Learning Categories */}
      <section id="categories-section" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{t.home.categoriesEyebrow}</span>
            <h2>{t.home.categoriesTitle}</h2>
            <p>{t.home.categoriesSub}</p>
          </div>

          <div className="grid-3">
            {categories.map(({ id, title, desc, image, alt, icon: Icon, done, total }) => {
              const pct = Math.round((done / total) * 100);
              return (
                <button
                  key={id}
                  id={`category-card-${id}`}
                  className="category-card"
                  onClick={() => navigate(id)}
                >
                  <div className="category-card-img">
                    <img src={image} alt={alt} />
                  </div>
                  <div className="category-card-body">
                    <div className="category-card-top">
                      <div className="category-icon">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <h3>{title}</h3>
                    </div>
                    <p>{desc}</p>
                    <div className="category-meta">
                      <span>
                        {done} / {total} {t.home.lessonsCount}
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="category-cta">
                      {t.home.openSection}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Adult Education Matters */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{t.home.whyEyebrow}</span>
            <h2>{t.home.whyTitle}</h2>
            <p>{t.home.whySub}</p>
          </div>

          <div className="grid-4">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="benefit-card">
                <div className="benefit-icon">
                  <Icon size={26} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Action Callout Band */}
      <section className="section">
        <div className="container">
          <div
            className="card"
            style={{
              background: 'linear-gradient(135deg, var(--navy-900), var(--navy-700))',
              color: '#ffffff',
              padding: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ maxWidth: 560 }}>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
                {t.home.ctaBannerTitle}
              </h2>
              <p style={{ color: '#d6e2f2', fontSize: '1.02rem' }}>{t.home.ctaBannerSub}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button id="home-take-quiz" className="btn btn-accent" onClick={() => navigate('quiz')}>
                <HelpCircle size={18} aria-hidden="true" />
                <span>{t.home.takeQuiz}</span>
              </button>
              <button
                id="home-view-dashboard"
                className="btn hero-btn-secondary"
                onClick={() => navigate('dashboard')}
              >
                <LayoutDashboard size={18} aria-hidden="true" />
                <span>{t.home.viewDashboard}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
