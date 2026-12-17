import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { EXECUTION_STEPS } from '../data/siteData';

export default function AboutPage() {
  const [activeStep, setActiveStep] = useState(EXECUTION_STEPS[0].num);

  return (
    <>
      <section className="page-hero page-hero-with-bg about">
        <img className="hero-bg-img" src="images/about-hero.jpg" alt="" aria-hidden="true" />
        <div className="hero-bg-overlay" aria-hidden="true" />
        <Reveal className="container">
          <h1>About Pravan Group</h1>
          <p>
            Engineering discipline, practical execution, and long-term reliability are at the center
            of every engagement.
          </p>
        </Reveal>
      </section>

      <section className="section about">
        <div className="container">
          <Reveal className="section-head">
            <h2>Who We Are</h2>
            <p>
              Pravan Group is an electrical services company focused on dependable power
              infrastructure delivery. We work across installations, wiring, safety, testing, solar
              systems, and technical consultancy.
            </p>
          </Reveal>

          <div className="split-grid">
            <Reveal className="card feature-text">
              <h3>Our Mission</h3>
              <p>
                To deliver safe and efficient electrical systems through strong planning, quality
                workmanship, and transparent communication.
              </p>
              <h3 style={{ marginTop: '1.25rem' }}>Our Vision</h3>
              <p>
                To be a trusted implementation and advisory partner for power systems across
                industrial facilities, commercial spaces, and utility/PSU engagements.
              </p>
            </Reveal>

            <Reveal as="aside" className="info-panel">
              <h3>Core Principles &amp; PSU Readiness</h3>
              <ul>
                <li>Safety before speed (CEA &amp; IS/IEC aligned)</li>
                <li>Technical clarity &amp; traceable test records</li>
                <li>Quality control at each execution stage</li>
                <li>Ready for Indian Railways &amp; UPPCL utility standards</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>What Sets Our Team Apart</h2>
            <p>
              We do not only install systems — we help clients make better technical choices for
              stable, compliant operations.
            </p>
          </Reveal>
          <div className="cards three-col stagger-grid">
            <Reveal className="card feature-text" style={{ '--i': 1 }}>
              <h3>Execution Readiness</h3>
              <p>Drawings, material planning, and sequence control to avoid on-site confusion.</p>
            </Reveal>
            <Reveal className="card feature-text" style={{ '--i': 2 }}>
              <h3>Standards Focus</h3>
              <p>A method that supports safe installation practice and department audit readiness.</p>
            </Reveal>
            <Reveal className="card feature-text" style={{ '--i': 3 }}>
              <h3>Lifecycle Thinking</h3>
              <p>Recommendations that consider maintenance and operational continuity.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section about">
        <div className="container">
          <Reveal className="section-head">
            <h2>Work Methodology</h2>
            <p>Our approach balances engineering detail with real project constraints.</p>
          </Reveal>
          <ol className="timeline timeline-interactive stagger-grid">
            {EXECUTION_STEPS.map((step, idx) => (
              <Reveal
                key={step.num}
                as="li"
                className={activeStep === step.num ? 'is-active' : ''}
                style={{ '--i': idx + 1 }}
                tabIndex={0}
                onClick={() => setActiveStep(step.num)}
              >
                <span className="timeline-step-badge">{step.num}</span>
                <strong className="timeline-step-title">{step.title}</strong>
                {step.desc}
              </Reveal>
            ))}
          </ol>

          <Reveal className="cta-strip">
            <h3>Looking for an experienced electrical execution partner?</h3>
            <Link to="/contact" className="btn">
              Talk to Our Team
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
