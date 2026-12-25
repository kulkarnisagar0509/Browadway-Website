import { Link } from 'react-router-dom';
import { FaShieldAlt, FaUserMd, FaCalendarCheck, FaHandHoldingHeart } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Hero.css';

const highlights = [
  { icon: <FaHandHoldingHeart />, text: 'Personalized Care Plans' },
  { icon: <FaUserMd />, text: 'Experienced Caregivers' },
  { icon: <FaCalendarCheck />, text: 'Flexible Scheduling' },
  { icon: <FaShieldAlt />, text: 'Safe & Reliable Support' },
];

export default function Hero() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-overlay" />
      <div className="container hero-container" ref={ref}>
        <div className={`hero-content ${isVisible ? 'active' : ''}`}>
          <div className="trust-badge">
            <FaShieldAlt className="trust-icon" />
            <span>Trusted by 500+ Canadian Families</span>
          </div>
          <h1>
            Providing Compassionate Home Care That Families Can Trust
          </h1>
          <p className="hero-subtitle">
            At Broadway Home Care, we are dedicated to helping seniors and individuals
            live safely, comfortably, and independently in the comfort of their own homes.
          </p>
          <div className="hero-highlights">
            {highlights.map((item, i) => (
              <div className="highlight-item" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                <span className="highlight-icon">{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <div className="hero-buttons">
            <Link to="/book" className="btn btn-primary">Book Free Consultation</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Our Team</Link>
          </div>
        </div>
        <div className={`hero-image ${isVisible ? 'active' : ''}`}>
          <div className="hero-image-wrapper">
            <img
              src="https://plus.unsplash.com/premium_photo-1681996650859-5b3ffaeef241?fm=jpg&q=80&w=1200&h=800&fit=crop"
              alt="Compassionate caregiver providing home care"
              className="hero-img"
            />
            <div className="floating-card card-top">
              <FaUserMd className="floating-icon" />
              <div>
                <strong>Expert Caregivers</strong>
                <span>Certified & Compassionate</span>
              </div>
            </div>
            <div className="floating-card card-bottom">
              <FaShieldAlt className="floating-icon" />
              <div>
                <strong>24/7 Support</strong>
                <span>Always Here For You</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}