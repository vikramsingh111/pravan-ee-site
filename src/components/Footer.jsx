import { Link } from 'react-router-dom';
import { COMPANY, SERVICES } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>{COMPANY.name}</h3>
            <p>{COMPANY.footerDescription}</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link to={`/services/${srv.slug}`}>{srv.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact &amp; Office</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="icon">📍</span>
                <div>
                  <strong>Office Address:</strong>
                  {COMPANY.location}
                </div>
              </li>
              <li>
                <span className="icon">📞</span>
                <div>
                  <strong>Phone / Contact:</strong>
                  <a href="tel:+917985618808">{COMPANY.phones[0]}</a> /{' '}
                  <a href="tel:+917982293028">{COMPANY.phones[1]}</a>
                </div>
              </li>
              <li>
                <span className="icon">✉️</span>
                <div>
                  <strong>Email ID:</strong>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </div>
              </li>
              <li>
                <span className="icon">🕒</span>
                <div>
                  <strong>Working Hours:</strong>
                  {COMPANY.hours}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 {COMPANY.name}. All Rights Reserved.</p>
          <p>Reliable Engineering &amp; Power Solutions</p>
        </div>
      </div>
    </footer>
  );
}
