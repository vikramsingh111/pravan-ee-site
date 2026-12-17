import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  const isServiceActive = location.pathname.startsWith('/services');

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  return (
    <header>
      <nav className="navigation" ref={navRef}>
        <Link to="/" className="brand-container">
          <div className="logo">
            <img src="Logo.png" alt="Pravan Group logo" />
          </div>
          <div className="brand-text">
            <div className="companyName">{COMPANY.name}</div>
            <div className="brand-tagline">
              <span>{COMPANY.taglineLeft}</span>
              <span className="tag-bullet">•</span>
              <span>{COMPANY.taglineRight}</span>
            </div>
          </div>
        </Link>

        <button
          type="button"
          className={`mobile-nav-toggle${mobileOpen ? ' is-active' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={(e) => {
            e.stopPropagation();
            setMobileOpen((prev) => !prev);
          }}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <ul className={`menu${mobileOpen ? ' is-open' : ''}`}>
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-active' : '')}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/products"
              className={({ isActive }) => (isActive ? 'nav-active nav-products' : '')}
            >
              Products
            </NavLink>
          </li>
          <li className={`dropdown${servicesOpen ? ' open' : ''}`}>
            <button
              type="button"
              className={`dropdown-trigger${isServiceActive ? ' nav-active' : ''}`}
              aria-expanded={servicesOpen}
              onClick={(e) => {
                e.stopPropagation();
                setServicesOpen((prev) => !prev);
              }}
            >
              <span>Services</span>
              <ChevronDown size={15} />
            </button>
            <ul className="dropdown-menu">
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <NavLink to={`/services/${srv.slug}`}>{srv.title}</NavLink>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-active' : '')}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-active' : '')}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
