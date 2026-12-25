import { FaUserMd, FaClipboardList, FaHome, FaUsers } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './WhyTrustUs.css';

const items = [
  {
    icon: <FaUserMd />,
    title: 'Experienced Caregivers',
    desc: 'Our team of certified professionals brings years of compassionate expertise to every home.',
  },
  {
    icon: <FaClipboardList />,
    title: 'Personalized Care Plans',
    desc: 'Every care plan is uniquely tailored to meet the individual needs and preferences of each client.',
  },
  {
    icon: <FaHome />,
    title: 'Comfort of Home',
    desc: 'Receive premium care in the familiar surroundings of your own home, where you feel most comfortable.',
  },
  {
    icon: <FaUsers />,
    title: 'Reliable Family Support',
    desc: 'We partner with families, providing peace of mind through consistent, trustworthy care.',
  },
];

export default function WhyTrustUs() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="why-trust section" id="why-trust">
      <div className="container">
        <div className="section-header reveal">
          <span className="subtitle">&#9733; Why Families Trust Us</span>
          <h2>Care Built on Trust, Compassion & Dedication</h2>
          <p>We deliver home care services that families across Canada rely on for their loved ones.</p>
        </div>
        <div className="trust-grid" ref={ref}>
          {items.map((item, i) => (
            <div
              className={`trust-card reveal ${isVisible ? 'active' : ''}`}
              key={i}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="trust-icon-wrap">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}