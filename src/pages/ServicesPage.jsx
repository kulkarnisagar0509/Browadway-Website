import { Link } from 'react-router-dom';
import { FaHandHoldingHeart, FaUserFriends, FaBrain, FaCoffee, FaClock, FaWheelchair, FaArrowRight } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PageHero from '../components/PageHero';
import CTA from '../components/CTA';
import './ServicesPage.css';

const services = [
  {
    icon: <FaHandHoldingHeart />,
    title: 'Personal Care Assistance',
    slug: 'personal-care',
    desc: 'Help with daily activities including bathing, grooming, dressing, and hygiene with dignity and respect. Our caregivers provide sensitive, professional support that preserves independence while ensuring safety.',
    features: ['Bathing & Grooming', 'Dressing Assistance', 'Medication Reminders', 'Meal Preparation'],
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=400&fit=crop',
    color: '#58B039',
  },
  {
    icon: <FaUserFriends />,
    title: 'Companion Care',
    slug: 'companion-care',
    desc: 'Meaningful companionship and social engagement to reduce isolation and improve overall well-being. Our companions create warm, lasting connections that brighten every day.',
    features: ['Social Interaction', 'Conversation & Reading', 'Accompanied Outings', 'Hobby Assistance'],
    image: 'https://plus.unsplash.com/premium_photo-1681967167615-8e9962bf4c90?fm=jpg&q=80&w=600&h=400&fit=crop',
    color: '#3b82f6',
  },
  {
    icon: <FaBrain />,
    title: 'Dementia & Memory Care',
    slug: 'dementia-care',
    desc: 'Specialized care for individuals with dementia, providing safety, routine, and compassionate support. Our trained specialists understand the unique challenges of memory-related conditions.',
    features: ['Cognitive Stimulation', 'Safety Monitoring', 'Routine Management', 'Family Support'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
    color: '#f59e0b',
  },
  {
    icon: <FaCoffee />,
    title: 'Respite Care',
    slug: 'respite-care',
    desc: 'Temporary relief for family caregivers, ensuring your loved one is well-cared for while you recharge. We provide seamless care transitions so your family member feels comfortable and supported.',
    features: ['Flexible Scheduling', 'Overnight Stays', 'Emergency Coverage', 'Holiday Relief'],
    image: 'https://plus.unsplash.com/premium_photo-1681996650859-5b3ffaeef241?fm=jpg&q=80&w=600&h=400&fit=crop',
    color: '#ef4444',
  },
  {
    icon: <FaClock />,
    title: '24-Hour Home Care',
    slug: '24-hour-care',
    desc: 'Round-the-clock care for those who need continuous support, providing safety and peace of mind. Our dedicated team ensures someone is always there when you need them most.',
    features: ['Live-In Caregivers', 'Night Supervision', 'Continuous Monitoring', 'Immediate Response'],
    image: 'https://images.unsplash.com/photo-1676281050264-178eff38874a?w=600&h=400&fit=crop',
    color: '#8b5cf6',
  },
  {
    icon: <FaWheelchair />,
    title: 'Mobility & Daily Assistance',
    slug: 'mobility-assistance',
    desc: 'Support with mobility, transfers, meal preparation, and light housekeeping for comfortable living. We help maintain independence while ensuring safety in every daily activity.',
    features: ['Transfer Assistance', 'Light Housekeeping', 'Transportation', 'Exercise Support'],
    image: 'https://images.unsplash.com/photo-1543333995-a78aea2eee50?w=600&h=400&fit=crop',
    color: '#06b6d4',
  },
    {
    icon: <FaUserFriends />,
    title: 'Wellness Medication Support',
    slug: 'wellness-medication-support',
    desc: 'Support with medication reminders, prescription organization, wellness monitoring, and safe medication assistance for healthier daily living. We help maintain independence while ensuring medications are managed safely and on time.',
    features: [ 'Medication Reminders',
    'Prescription Organization',
    'Wellness Monitoring',
    'Safe Medication Assistance'],
    image: '/images/support.jpg',
    color: '#14b8a6',
  },
    {
    icon: <FaHandHoldingHeart />,
    title: 'Gentle Foot Wellness',
    slug: 'gentle-foot-wellness',
    desc: 'Caring for your feet is essential for maintaining balance, comfort, and everyday mobility. As you age, reduced flexibility, vision changes, and certain health conditions can make regular foot care more difficult without proper support and assistance.',
    features: ['Routine Foot Care',
    'Nail Maintenance',
    'Skin Care Support',
    'Comfort Monitoring'],
    image: '/images/foot.jpg',
    color: '#f97316',
  },
];

export default function ServicesPage() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive home care services designed to support independence and enhance quality of life."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Services' }]}
      />

      <section className="services-page section">
        <div className="container">
          <div className="services-page-grid" ref={ref}>
            {services.map((service, i) => (
              <div
                className={`service-page-card reveal ${isVisible ? 'active' : ''}`}
                key={i}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="service-page-img-wrap">
                  <img src={service.image} alt={service.title} className="service-page-img" />
                  <div className="service-page-img-overlay" style={{ background: `linear-gradient(135deg, ${service.color}22, ${service.color}44)` }} />
                </div>
                <div className="service-page-content">
                  <div className="service-page-icon" style={{ background: `${service.color}15`, color: service.color }}>
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <ul className="service-features">
                    {service.features.map((feat, j) => (
                      <li key={j}>{feat}</li>
                    ))}
                  </ul>
                  <Link to={`/services/${service.slug}`} className="service-page-link" style={{ color: service.color }}>
                    Learn More <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}