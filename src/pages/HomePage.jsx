import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, BookOpen, Factory, ShieldCheck, Sun, Zap } from 'lucide-react';
import Reveal from '../components/Reveal';
import { EXECUTION_STEPS, PARTNER_LOGOS, SECTORS, SERVICES } from '../data/siteData';

const SERVICE_ICONS = {
  zap: Zap,
  factory: Factory,
  activity: Activity,
  shield: ShieldCheck,
  sun: Sun,
  book: BookOpen,
};

export default function HomePage() {
  const [activeSectorKey, setActiveSectorKey] = useState(SECTORS[0].key);
  const [activeStepNum, setActiveStepNum] = useState(EXECUTION_STEPS[0].num);

  const activeSector = SECTORS.find((s) => s.key === activeSectorKey) || SECTORS[0];

  const handleCardSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    e.currentTarget.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <>
      <section className="hero-home page-hero-with-bg">
        <img className="hero-bg-img" src="images/services/ht-lt.jpg" alt="" aria-hidden="true" />
        <div className="hero-bg-overlay" aria-hidden="true" />
        <Reveal className="container">
          <div className="hero-badge">
            <span className="badge-dot" />
            Electrical Engineering • Solar EPC • Utility &amp; PSU Works
          </div>
          <h1>Professional Electrical Solutions for Modern Infrastructure</h1>
          <p>
            Pravan Group plans, builds, tests, and supports dependable power systems for Indian
            Railways, UPPCL utilities, industrial plants, commercial complexes, and residential
            facilities.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn">
              Start Your Project Discussion
            </Link>
            <a href="#services" className="btn btn-ghost">
              Explore Our Services
            </a>
          </div>
          <div className="hero-kpis stagger-grid">
            <Reveal className="kpi" style={{ '--i': 1 }}>
              <strong>Turnkey Execution</strong>
              Site-ready HT/LT &amp; Solar delivery
            </Reveal>
            <Reveal className="kpi" style={{ '--i': 2 }}>
              <strong>Safety First</strong>
              CEA &amp; IS/IEC compliance rigor
            </Reveal>
            <Reveal className="kpi" style={{ '--i': 3 }}>
              <strong>Lifecycle Support</strong>
              Testing, handover &amp; guidance
            </Reveal>
          </div>
        </Reveal>
      </section>

      <section className="partners-strip" aria-label="Approved equipment partners">
        <div className="container">
          <p className="partners-label">Trusted Equipment &amp; Technology Partners</p>
        </div>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="partner-logo-item"
                aria-hidden={idx >= PARTNER_LOGOS.length}
              >
                <img src={partner.src} alt={idx >= PARTNER_LOGOS.length ? '' : partner.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <main>
        <section className="section" id="services">
          <div className="container">
            <Reveal className="section-head">
              <h2>Complete Service Portfolio</h2>
              <p>
                From incoming power and distribution to solar generation and advisory, we provide
                practical solutions with clear technical accountability.
              </p>
            </Reveal>
            <div className="cards stagger-grid">
              {SERVICES.map((srv, idx) => {
                const Icon = SERVICE_ICONS[srv.icon] || Zap;
                return (
                  <Reveal
                    key={srv.slug}
                    as={Link}
                    to={`/services/${srv.slug}`}
                    className="card services"
                    style={{ '--i': idx + 1 }}
                    onMouseMove={handleCardSpotlight}
                  >
                    <div className="service-card-media">
                      <img src={srv.image} alt={srv.title} loading="lazy" />
                      <span className="service-icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                    </div>
                    <div className="service-card-body">
                      <h3>{srv.title}</h3>
                      <p>{srv.shortDesc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="approach">
          <div className="container">
            <Reveal className="section-head">
              <h2>How We Execute</h2>
              <p>
                Every project follows a structured workflow so quality, documentation, and timelines
                remain predictable.
              </p>
            </Reveal>
            <ol className="timeline timeline-interactive stagger-grid">
              {EXECUTION_STEPS.map((step, idx) => (
                <Reveal
                  key={step.num}
                  as="li"
                  className={activeStepNum === step.num ? 'is-active' : ''}
                  style={{ '--i': idx + 1 }}
                  tabIndex={0}
                  onClick={() => setActiveStepNum(step.num)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStepNum(step.num);
                    }
                  }}
                >
                  <span className="timeline-step-badge">{step.num}</span>
                  <strong className="timeline-step-title">{step.title}</strong>
                  {step.desc}
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="compliance">
          <div className="container">
            <Reveal className="section-head">
              <h2>Utility, PSU &amp; Compliance Readiness</h2>
              <p>
                Structured documentation, safety discipline, and standards-aligned execution built
                for public-sector and utility engagements such as Indian Railways and UPPCL.
              </p>
            </Reveal>
            <div className="cards three-col stagger-grid">
              <Reveal as="article" className="card feature-text" style={{ '--i': 1 }}>
                <h3>Standards-Aligned Execution</h3>
                <p>
                  Work methods aligned with CEA Safety Regulations, IS/IEC standards, and utility
                  technical specifications for 11kV/33kV HT &amp; LT networks.
                </p>
              </Reveal>
              <Reveal as="article" className="card feature-text" style={{ '--i': 2 }}>
                <h3>Traceable Testing &amp; QA Logs</h3>
                <p>
                  Stage-wise inspection checklists, IR/continuity/earth-resistance test records, and
                  pre-commissioning documentation ready for department sign-off.
                </p>
              </Reveal>
              <Reveal as="article" className="card feature-text" style={{ '--i': 3 }}>
                <h3>Safety, PPE &amp; Site Discipline</h3>
                <p>
                  Permit-to-work practices, LOTO/isolation protocols, certified protective gear, and
                  structured site supervision for live-utility environments.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="industries">
          <div className="container">
            <Reveal className="section-head">
              <h2>Sectors We Support</h2>
              <p>
                Select a sector below to see how our team adapts electrical scope for utility, PSU,
                industrial, and commercial realities.
              </p>
            </Reveal>
            <Reveal className="pill-row" role="tablist" aria-label="Supported sectors">
              {SECTORS.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  role="tab"
                  aria-selected={activeSectorKey === sec.key}
                  className={`sector-pill${activeSectorKey === sec.key ? ' active' : ''}`}
                  onClick={() => setActiveSectorKey(sec.key)}
                >
                  {sec.label}
                </button>
              ))}
            </Reveal>

            <div key={activeSector.key} className="sector-detail-card is-updating" role="tabpanel">
              <h3>{activeSector.title}</h3>
              <p>{activeSector.summary}</p>
              <div className="sector-tags">
                {activeSector.tags.map((tag) => (
                  <span key={tag} className="sector-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="sector-detail-footer">
                <Link className="sector-link" to={activeSector.link}>
                  View recommended solution →
                </Link>
              </div>
            </div>

            <Reveal className="cta-strip">
              <h3>Need a technical proposal with scope and budget guidance?</h3>
              <p>Share your requirement and we will suggest a practical implementation path.</p>
              <Link to="/contact" className="btn">
                Request Consultation
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
