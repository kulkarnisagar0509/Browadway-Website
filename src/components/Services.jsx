import { Link } from 'react-router-dom';
import { FaHandHoldingHeart, FaUserFriends, FaBrain, FaCoffee, FaClock, FaWheelchair } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

const services = [
  {
    icon: <FaHandHoldingHeart />,
    title: 'Personal Care Assistance',
    slug: 'personal-care',
    desc: 'Help with daily activities including bathing, grooming, dressing, and hygiene with dignity and respect.',
    color: '#58B039',
  },
  {
    icon: <FaUserFriends />,
    title: 'Companion Care',
    slug: 'companion-care',
    desc: 'Meaningful companionship and social engagement to reduce isolation and improve overall well-being.',
    color: '#3b82f6',
  },
  {
    icon: <FaBrain />,
    title: 'Dementia & Memory Care',
    slug: 'dementia-care',
    desc: 'Specialized care for individuals with dementia, providing safety, routine, and compassionate support.',
    color: '#f59e0b',
  },
  {
    icon: <FaCoffee />,
    title: 'Respite Care',
    slug: 'respite-care',
    desc: 'Temporary relief for family caregivers, ensuring your loved one is well-cared for while you recharge.',
    color: '#ef4444',
  },
  {
    icon: <FaClock />,
    title: '24-Hour Home Care',
    slug: '24-hour-care',
    desc: 'Round-the-clock care for those who need continuous support, providing safety and peace of mind.',
    color: '#8b5cf6',
  },
  {
    icon: <FaWheelchair />,
    title: 'Mobility & Daily Assistance',
    slug: 'mobility-assistance',
    desc: 'Support with mobility, transfers, meal preparation, and light housekeeping for comfortable living.',
    color: '#06b6d4',
  },
];

export default function Services() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header reveal">
          <span className="subtitle">&#9733; Our Services</span>
          <h2>Comprehensive Home Care Services</h2>
          <p>We offer a full range of personalized home care services designed to support independence and enhance quality of life.</p>
        </div>
        <div className="services-grid" ref={ref}>
          {services.map((service, i) => (
            <div
              className={`service-card reveal ${isVisible ? 'active' : ''}`}
              key={i}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="service-icon" style={{ background: `${service.color}15`, color: service.color }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <Link to={`/services/${service.slug}`} className="service-link" style={{ color: service.color }}>
                Learn More &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}