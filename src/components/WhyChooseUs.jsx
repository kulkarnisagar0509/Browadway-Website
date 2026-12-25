import { FaHeart, FaCogs, FaCalendarAlt, FaUserCheck, FaShieldAlt, FaComments } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhyChooseUs.css';

const reasons = [
  { icon: <FaHeart />, title: 'Compassionate Caregivers', desc: 'Caregivers who genuinely care about the well-being and happiness of every client.' },
  { icon: <FaCogs />, title: 'Customized Care Solutions', desc: 'Tailored care plans designed specifically around individual needs and preferences.' },
  { icon: <FaCalendarAlt />, title: 'Flexible Scheduling', desc: 'Care schedules that adapt to your family\'s needs, available when you need us.' },
  { icon: <FaUserCheck />, title: 'Client-Focused Care', desc: 'Every decision we make is centered around the comfort and dignity of our clients.' },
  { icon: <FaShieldAlt />, title: 'Safe Environment', desc: 'Rigorous safety protocols and trained professionals ensuring a secure home environment.' },
  { icon: <FaComments />, title: 'Reliable Communication', desc: 'Open, transparent communication with families every step of the way.' },
];

export default function WhyChooseUs() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="why-choose section">
      <div className="why-choose-bg" />
      <div className="container" ref={ref}>
        <div className="section-header">
          <span className="subtitle" style={{ color: '#a5d6a7' }}>&#9733; Why Choose Us</span>
          <h2 style={{ color: 'var(--white)' }}>Why Broadway Home Care Stands Apart</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>
            We go beyond care — we build relationships, trust, and a genuine sense of belonging.
          </p>
        </div>
        <div className="why-grid">
          {reasons.map((item, i) => (
            <div
              className={`why-card reveal ${isVisible ? 'active' : ''}`}
              key={i}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}