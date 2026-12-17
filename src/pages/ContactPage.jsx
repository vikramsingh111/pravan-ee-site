import { useState } from 'react';
import Reveal from '../components/Reveal';
import { COMPANY, FAQS } from '../data/siteData';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: 'HT and LT Installation',
    facility: 'Indian Railways',
    load: '',
    notes: '',
  });
  const [status, setStatus] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const updateField = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const buildSummary = () =>
    [
      `Project Inquiry — ${COMPANY.name}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Service Required: ${form.service}`,
      `Facility / Department: ${form.facility}`,
      form.location.trim() ? `Site Location: ${form.location.trim()}` : null,
      form.load.trim() ? `Estimated Load / Capacity: ${form.load.trim()}` : null,
      form.notes.trim() ? `Details: ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    const subject = encodeURIComponent(
      `Project Inquiry: ${form.service} (${form.facility}) - ${form.name.trim()}`
    );
    const body = encodeURIComponent(buildSummary());
    setStatus({
      type: 'success',
      text: 'Opening your email client with the formatted project brief...',
    });
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    if (!form.name.trim() || !form.phone.trim()) {
      setStatus({ type: 'info', text: 'Please enter your Full Name and Phone number first.' });
      return;
    }
    try {
      await navigator.clipboard.writeText(buildSummary());
      setStatus({
        type: 'success',
        text: 'Project brief copied to clipboard! You can paste it into WhatsApp or Email.',
      });
    } catch {
      setStatus({
        type: 'info',
        text: `Please use "Send via Email" or call ${COMPANY.phones[0]} directly.`,
      });
    }
  };

  return (
    <>
      <section className="page-hero page-hero-with-bg contact">
        <img className="hero-bg-img" src="images/contact-hero.jpg" alt="" aria-hidden="true" />
        <div className="hero-bg-overlay" aria-hidden="true" />
        <Reveal className="container">
          <h1>Contact {COMPANY.name}</h1>
          <p>Share your project requirement and get technical guidance with clear next steps.</p>
        </Reveal>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>How to Reach Us</h2>
            <p>
              Our team is available for utility/PSU subcontracts, installation projects, audits,
              upgrades, and technical consultations.
            </p>
          </Reveal>

          <div className="split-grid">
            <Reveal className="inquiry-card">
              <h3>Send a Project Inquiry</h3>
              <p>
                Fill in your project details below to generate a structured technical brief for our
                engineering team.
              </p>
              <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="inqName">Full Name *</label>
                  <input
                    id="inqName"
                    type="text"
                    placeholder="e.g., Rajesh Sharma"
                    value={form.name}
                    onChange={updateField('name')}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="inqPhone">Phone / WhatsApp *</label>
                  <input
                    id="inqPhone"
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={form.phone}
                    onChange={updateField('phone')}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="inqEmail">Email Address</label>
                  <input
                    id="inqEmail"
                    type="email"
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={updateField('email')}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="inqLocation">Site Location</label>
                  <input
                    id="inqLocation"
                    type="text"
                    placeholder="City / Division / Industrial Area"
                    value={form.location}
                    onChange={updateField('location')}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="inqService">Service Required *</label>
                  <select id="inqService" value={form.service} onChange={updateField('service')}>
                    <option value="HT and LT Installation">HT and LT Installation</option>
                    <option value="Solar Installation">Solar Installation</option>
                    <option value="Industrial Wiring">Industrial Wiring</option>
                    <option value="Testing and Commissioning">Testing and Commissioning</option>
                    <option value="Safety and Audit">Safety and Audit</option>
                    <option value="Electrical Consultancy">Electrical Consultancy</option>
                    <option value="Utility / PSU Subcontract & Liaisoning">
                      Utility / PSU Subcontract &amp; Liaisoning
                    </option>
                    <option value="Product Supply / Equipment">Product Supply / Equipment</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="inqFacility">Facility / Department Type *</label>
                  <select
                    id="inqFacility"
                    value={form.facility}
                    onChange={updateField('facility')}
                  >
                    <option value="Indian Railways">Indian Railways</option>
                    <option value="UPPCL / Power Utility">UPPCL / Power Utility</option>
                    <option value="Industrial Unit">Industrial Unit</option>
                    <option value="Commercial Building">Commercial Building</option>
                    <option value="Residential Community">Residential Community</option>
                    <option value="Warehouse / Logistics">Warehouse / Logistics</option>
                    <option value="Institution">Institution</option>
                    <option value="SME / Workshop">SME / Workshop</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label htmlFor="inqLoad">Connected Load / Solar Capacity (Optional)</label>
                  <input
                    id="inqLoad"
                    type="text"
                    placeholder="e.g., 250 kVA / 50 kW Rooftop"
                    value={form.load}
                    onChange={updateField('load')}
                  />
                </div>
                <div className="form-field full">
                  <label htmlFor="inqNotes">Project Scope or Requirement</label>
                  <textarea
                    id="inqNotes"
                    rows="3"
                    placeholder="Share timeline, tender/work-order scope, or technical requirements..."
                    value={form.notes}
                    onChange={updateField('notes')}
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn">
                    Send via Email
                  </button>
                  <button type="button" className="btn-secondary-outline" onClick={handleCopy}>
                    Copy Brief for WhatsApp
                  </button>
                </div>
                {status && <div className={`form-status ${status.type}`}>{status.text}</div>}
              </form>
            </Reveal>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Reveal className="contact-box" style={{ width: '100%' }}>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </p>
                <p>
                  <strong>Phone:</strong>{' '}
                  <a href="tel:+917985618808">{COMPANY.phones[0]}</a>,{' '}
                  <a href="tel:+917982293028">{COMPANY.phones[1]}</a>
                </p>
                <p>
                  <strong>Location:</strong> {COMPANY.location}
                </p>
                <p>
                  <strong>Business Hours:</strong> Monday to Saturday, 10:00 AM to 8:00 PM
                </p>
              </Reveal>

              <Reveal as="aside" className="info-panel">
                <h3>Best Details to Share</h3>
                <ul>
                  <li>Site location and department / facility type</li>
                  <li>Service required and target timeline</li>
                  <li>Connected load, voltage level, or utility info</li>
                  <li>Any current issue, audit, or upgrade target</li>
                </ul>
              </Reveal>
            </div>
          </div>

          <div className="metrics stagger-grid">
            <Reveal className="metric" style={{ '--i': 1 }}>
              <strong>Initial Reply</strong>
              Typically within one business day
            </Reveal>
            <Reveal className="metric" style={{ '--i': 2 }}>
              <strong>Site Visit</strong>
              Planned based on scope and location
            </Reveal>
            <Reveal className="metric" style={{ '--i': 3 }}>
              <strong>Proposal</strong>
              Technical and commercial details
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>Frequently Asked Questions</h2>
          </Reveal>
          <div className="faq-list stagger-grid">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal
                  key={item.q}
                  as="article"
                  className={`faq-item accordion${isOpen ? ' is-open' : ''}`}
                  style={{ '--i': idx + 1 }}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className="faq-panel">
                    <p>{item.a}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
