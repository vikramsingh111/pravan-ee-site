import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SolarCalculators from '../components/SolarCalculators';
import { SERVICES } from '../data/siteData';

const SOLAR_SLIDES = [
  'images/Solar-01.jpeg',
  'images/Solar-02.jpeg',
  'images/Solar-03.jpeg',
  'images/Solar-04.jpeg',
  'images/Solar-05.jpeg',
  'images/Solar-06.jpeg',
  'images/Solar-07.jpeg',
];

export default function ServicePage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (slug !== 'solar') return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SOLAR_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slug]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const themeSlug = slug === 'ht-lt' ? 'htlt' : slug;

  return (
    <>
      {slug === 'solar' ? (
        <section className="image-slider solar-slider">
          <div className="slider-container">
            {SOLAR_SLIDES.map((src, idx) => (
              <div key={src} className={`slide${idx === slideIdx ? ' active' : ''}`}>
                <img src={src} alt={`Solar project ${idx + 1}`} />
              </div>
            ))}
            <div className="slider-text">
              <h1>{service.heroTitle}</h1>
              <p>{service.heroSubtitle}</p>
              <Link to="/contact" className="btn">
                Get Site Assessment
              </Link>
            </div>
            <div className="slider-dots">
              {SOLAR_SLIDES.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  className={`dot${idx === slideIdx ? ' active' : ''}`}
                  onClick={() => setSlideIdx(idx)}
                />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className={`page-hero page-hero-with-bg ${themeSlug}`}>
          {service.image && (
            <img className="hero-bg-img" src={service.image} alt="" aria-hidden="true" />
          )}
          <div className="hero-bg-overlay" aria-hidden="true" />
          <Reveal className="container">
            <h1>{service.heroTitle}</h1>
            <p>{service.heroSubtitle}</p>
          </Reveal>
        </section>
      )}

      <section className={`section ${slug === 'solar' ? 'solar-section01' : `${themeSlug}-main`}`}>
        <div className="container">
          <Reveal className="section-head">
            <h2>Scope of Service</h2>
            <p>{service.scopeIntro}</p>
          </Reveal>

          <div className="cards three-col stagger-grid">
            {service.scopeCards.map((card, idx) => (
              <Reveal
                key={card.title}
                as="article"
                className="card feature-text"
                style={{ '--i': idx + 1 }}
              >
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </Reveal>
            ))}
          </div>

          <div className="split-grid">
            <Reveal className="card feature-text">
              <h3>Typical Deliverables</h3>
              <ul className="timeline">
                {service.deliverables.map((d) => (
                  <li key={d.label}>
                    <strong>{d.label}:</strong> {d.text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="aside" className="info-panel">
              <h3>Common Applications</h3>
              <ul>
                {service.applications.map((app) => (
                  <li key={app}>{app}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          {slug === 'solar' && <SolarCalculators />}

          <Reveal className="cta-strip">
            <h3>{service.ctaTitle}</h3>
            <Link to="/contact" className="btn">
              Get Technical Consultation
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
