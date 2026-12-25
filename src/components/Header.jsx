import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaClock, FaBars, FaTimes } from 'react-icons/fa';
import logoImg from '../assets/logo.png';
import './Header.css';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span><FaPhoneAlt /> +1 (416) 555-0199</span>
            <span><FaEnvelope /> <a href="https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca" target="_blank" rel="noopener noreferrer">info@broadwayhomecare.ca</a></span>
          </div>
          <div className="top-bar-right">
            <span><FaClock /> Mon - Fri: 8:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>
      <nav className="navbar">
        <div className="container navbar-inner">
          <NavLink to="/" className="logo">
            <img src={logoImg} alt="Broadway Home Care" className="logo-img" />
          </NavLink>
          <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                  end={link.href === '/'}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
            <li className="nav-cta-mobile">
              <NavLink to="/book" className="btn btn-primary nav-cta-btn" onClick={() => setMobileOpen(false)}>
                Book Appointment
              </NavLink>
            </li>
          </ul>
          <NavLink to="/book" className="btn btn-primary nav-cta-desktop">
            Book Appointment
          </NavLink>
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
    </header>
  );
}