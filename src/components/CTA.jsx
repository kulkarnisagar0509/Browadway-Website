import { Link } from 'react-router-dom';
import { FaCalendarCheck, FaPhoneAlt } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CTA.css';

export default function CTA() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="cta-section" ref={ref}>
      <div className="cta-overlay" />
      <div className={`container cta-content ${isVisible ? 'active' : ''}`}>
        <h2>Compassionate Home Care Starts With A Simple Conversation</h2>
        <p>
          Take the first step towards reliable, compassionate care for your loved ones.
          We&apos;re here to listen, guide, and support you every step of the way.
        </p>
        <div className="cta-buttons">
          <Link to="/book" className="btn btn-primary">
            <FaCalendarCheck /> Book Appointment
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            <FaPhoneAlt /> Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}