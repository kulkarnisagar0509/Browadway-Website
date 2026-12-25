import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import logoImg from '../assets/icon.png';
import './Footer.css';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { name: 'Personal Care', href: '/services/personal-care' },
  { name: 'Companion Care', href: '/services/companion-care' },
  { name: 'Dementia Care', href: '/services/dementia-care' },
  { name: 'Respite Care', href: '/services/respite-care' },
  { name: '24-Hour Care', href: '/services/24-hour-care' },
];

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      const subject = encodeURIComponent('Newsletter Subscription Request');
      const body = encodeURIComponent(`Hello,\n\nI would like to subscribe to the Broadway Home Care newsletter.\n\nMy email: ${newsletterEmail}\n\nThank you!`);
      window.open(`https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca&su=${subject}&body=${body}`, '_blank');
      setNewsletterEmail('');
    }
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-about">
            <div className="footer-logo">
              <Link to="/"><img src={logoImg} alt="Broadway Home Care" className="logo-img" /></Link>
            </div>
            <p>
              Providing compassionate, reliable, and professional home care services
              for seniors and individuals across Canada. Your family&apos;s well-being is our priority.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
            </div>
          </div>

          <div className="footer-links-col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.name}><Link to={link.href}>{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Our Services</h4>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.name}><Link to={link.href}>{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <FaPhoneAlt className="contact-icon" />
              <span>+1 (416) 555-0199</span>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <a href="https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca" target="_blank" rel="noopener noreferrer">info@broadwayhomecare.ca</a>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>123 Broadway Ave, Toronto, ON M4P 1E2</span>
            </div>
            <div className="newsletter">
              <h5>Newsletter</h5>
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  placeholder="Your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; 2026 Broadway Home Care. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}