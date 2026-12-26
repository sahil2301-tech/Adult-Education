import React from 'react';
import { Target, Heart, Lightbulb, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SpeakButton from '../components/SpeakButton';

export default function AboutPage() {
  const { t, navigate } = useApp();

  const objectives = [
    'Make basic reading, writing, and math approachable for adults with little or no formal schooling.',
    'Connect every lesson to real daily tasks such as shopping, banking, medicine safety, and filling forms.',
    'Support multilingual learning in English, Kannada, and Hindi with built-in audio read-aloud tools.',
    'Offer an encouraging, private, self-paced environment with large text and high-contrast accessibility.',
  ];

  const pillars = [
    {
      icon: Target,
      title: 'Practical Focus',
      desc: 'Instead of abstract textbook drills, learners practice using rupee notes, grocery bills, public signs, and medicine labels.',
    },
    {
      icon: Heart,
      title: 'Respectful & Dignified',
      desc: 'Every screen uses calm layouts, large readable fonts, warm encouragement, and zero judgment for beginners.',
    },
    {
      icon: Lightbulb,
      title: 'Confidence First',
      desc: 'Instant friendly feedback, interactive quizzes, and progress badges motivate learners to keep moving forward.',
    },
    {
      icon: Users,
      title: 'Family & Community Impact',
      desc: 'When an adult gains foundational skills, the entire household benefits through safer health choices and stronger finances.',
    },
  ];

  return (
    <div className="page-wrapper fade-in">
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div>
            <h1>{t.pages.aboutTitle}</h1>
            <p>{t.pages.aboutSub}</p>
          </div>
          <SpeakButton
            id="about-speak"
            text="Adult education means giving every adult the opportunity to learn practical reading, writing, and mathematics skills at any age. Foundational learning builds confidence, dignity, and independence in daily life."
          />
        </div>
      </section>

      <div className="container">
        <div className="grid-2" style={{ alignItems: 'center', marginBottom: '3rem' }}>
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            <img
              src="/images/about-community.jpg"
              alt="Educator guiding a circle of adult learners in a welcoming sunlit community classroom"
              style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
            />
          </div>
          <div>
            <span className="eyebrow">Project Purpose</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.1rem)', fontWeight: 800, marginBottom: '0.85rem' }}>
              What Adult Education Means
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '1.03rem' }}>
              Adult education empowers people who missed early schooling opportunities to build essential
              reading, writing, numeracy, and digital readiness skills later in life. It is grounded in
              respect for each learner’s life experience.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.03rem' }}>
              <strong>Saksham</strong> explores how clear design, audio narration, local languages, and
              everyday simulations help adults step into shops, banks, clinics, and workplaces with genuine
              self-reliance.
            </p>
          </div>
        </div>

        <section style={{ marginBottom: '3rem' }}>
          <div className="section-header" style={{ marginBottom: '1.75rem' }}>
            <span className="eyebrow">How It Helps</span>
            <h2>Why Foundational Learning Matters</h2>
          </div>
          <div className="grid-4">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="benefit-card">
                <div className="benefit-icon">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '1rem' }}>
            Project Objectives
          </h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            {objectives.map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.7rem',
                  padding: '0.9rem',
                  background: 'var(--bg-surface-alt)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <CheckCircle2 size={20} style={{ color: 'var(--success)', flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontWeight: 600, fontSize: '0.96rem' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            background: 'var(--yellow-50)',
            borderColor: 'var(--yellow-400)',
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.25rem' }}>
              Ready to explore the lessons?
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Start with English alphabets, everyday grocery math, or our hands-on ATM simulator.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('literacy')}>
            <span>{t.startLearning}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
