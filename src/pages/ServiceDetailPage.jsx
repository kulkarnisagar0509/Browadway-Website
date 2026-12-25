import { useParams, Link } from 'react-router-dom';
import { FaHandHoldingHeart, FaUserFriends, FaBrain, FaCoffee, FaClock, FaWheelchair, FaCheck, FaArrowLeft, FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PageHero from '../components/PageHero';
import CTA from '../components/CTA';
import './ServiceDetailPage.css';

const serviceData = {
  'personal-care': {
    icon: <FaHandHoldingHeart />,
    title: 'Personal Care Assistance',
    subtitle: 'Compassionate support for daily living activities with dignity and respect.',
    desc: 'Our Personal Care Assistance service provides sensitive, professional support for daily activities while preserving your independence and dignity. Our trained caregivers assist with bathing, grooming, dressing, and personal hygiene, ensuring comfort and safety in the familiar surroundings of your own home.',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=500&fit=crop',
    color: '#58B039',
    benefits: [
      'Maintain independence while receiving needed support',
      'Professional and respectful assistance with personal hygiene',
      'Medication reminders and health monitoring',
      'Consistent caregivers who understand your preferences',
    ],
    features: [
      { title: 'Bathing & Grooming', desc: 'Sensitive assistance with personal hygiene and grooming routines.' },
      { title: 'Dressing Assistance', desc: 'Help with clothing selection and dressing while respecting preferences.' },
      { title: 'Medication Reminders', desc: 'Timely reminders to ensure medications are taken as prescribed.' },
      { title: 'Meal Preparation', desc: 'Nutritious meal planning and preparation tailored to dietary needs.' },
    ],
  },
  'companion-care': {
    icon: <FaUserFriends />,
    title: 'Companion Care',
    subtitle: 'Meaningful companionship that reduces isolation and enhances well-being.',
    desc: 'Our Companion Care service provides meaningful social interaction and emotional support. Whether it\'s sharing conversations, enjoying hobbies together, or accompanying clients on outings, our companions create warm, lasting connections that brighten every day and reduce feelings of isolation.',
    image: 'https://plus.unsplash.com/premium_photo-1681967167615-8e9962bf4c90?fm=jpg&q=80&w=800&h=500&fit=crop',
    color: '#3b82f6',
    benefits: [
      'Reduce isolation and improve mental well-being',
      'Engage in meaningful conversations and activities',
      'Accompaniment to appointments and social events',
      'Consistent companionship from a matched caregiver',
    ],
    features: [
      { title: 'Social Interaction', desc: 'Engaging conversations and shared activities to reduce loneliness.' },
      { title: 'Conversation & Reading', desc: 'Reading books, discussing news, and sharing stories together.' },
      { title: 'Accompanied Outings', desc: 'Company for walks, shopping, appointments, and social events.' },
      { title: 'Hobby Assistance', desc: 'Support with hobbies, crafts, puzzles, and recreational activities.' },
    ],
  },
  'dementia-care': {
    icon: <FaBrain />,
    title: 'Dementia & Memory Care',
    subtitle: 'Specialized support for individuals with memory-related conditions.',
    desc: 'Our Dementia & Memory Care service provides specialized, compassionate support for individuals living with Alzheimer\'s and other forms of dementia. Our trained specialists understand the unique challenges of memory-related conditions and create safe, comfortable environments that promote dignity and quality of life.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=500&fit=crop',
    color: '#f59e0b',
    benefits: [
      'Specially trained caregivers in dementia support',
      'Safe and comfortable home environment management',
      'Cognitive stimulation activities and routine management',
      'Continuous family communication and support',
    ],
    features: [
      { title: 'Cognitive Stimulation', desc: 'Activities designed to engage memory and cognitive function.' },
      { title: 'Safety Monitoring', desc: 'Ensuring a safe home environment with wandering prevention.' },
      { title: 'Routine Management', desc: 'Maintaining consistent daily routines for comfort and stability.' },
      { title: 'Family Support', desc: 'Regular updates and guidance for family members.' },
    ],
  },
  'respite-care': {
    icon: <FaCoffee />,
    title: 'Respite Care',
    subtitle: 'Temporary relief for family caregivers with seamless care transitions.',
    desc: 'Our Respite Care service gives family caregivers the opportunity to rest and recharge, knowing their loved one is in capable, caring hands. We provide seamless care transitions so your family member feels comfortable and supported, whether you need a few hours or several days of relief.',
    image: 'https://plus.unsplash.com/premium_photo-1681996650859-5b3ffaeef241?fm=jpg&q=80&w=800&h=500&fit=crop',
    color: '#ef4444',
    benefits: [
      'Flexible scheduling to meet your family\'s needs',
      'Seamless transition from family care to professional support',
      'Peace of mind knowing your loved one is well cared for',
      'Available for short-term or extended periods',
    ],
    features: [
      { title: 'Flexible Scheduling', desc: 'Care available for a few hours, overnight, or extended periods.' },
      { title: 'Overnight Stays', desc: 'Professional overnight care so family caregivers can rest.' },
      { title: 'Emergency Coverage', desc: 'Short-notice care when unexpected situations arise.' },
      { title: 'Holiday Relief', desc: 'Reliable care coverage during holiday periods.' },
    ],
  },
  '24-hour-care': {
    icon: <FaClock />,
    title: '24-Hour Home Care',
    subtitle: 'Round-the-clock support for continuous safety and peace of mind.',
    desc: 'Our 24-Hour Home Care service provides continuous, around-the-clock support for individuals who need constant assistance. Our dedicated team ensures someone is always there when you need them most, providing comprehensive care that covers all aspects of daily living and health monitoring.',
    image: 'https://images.unsplash.com/photo-1676281050264-178eff38874a?w=800&h=500&fit=crop',
    color: '#8b5cf6',
    benefits: [
      'Continuous care with dedicated live-in caregivers',
      'Immediate response to emergencies and changing needs',
      'Comprehensive health monitoring and medication management',
      'Complete peace of mind for families',
    ],
    features: [
      { title: 'Live-In Caregivers', desc: 'Dedicated caregivers who live in the home for continuous support.' },
      { title: 'Night Supervision', desc: 'Professional overnight monitoring and assistance.' },
      { title: 'Continuous Monitoring', desc: 'Regular health checks and status updates throughout the day.' },
      { title: 'Immediate Response', desc: 'Quick response to any emergencies or changes in condition.' },
    ],
  },
  'mobility-assistance': {
    icon: <FaWheelchair />,
    title: 'Mobility & Daily Assistance',
    subtitle: 'Support for independence, mobility, and comfortable daily living.',
    desc: 'Our Mobility & Daily Assistance service helps individuals maintain their independence while receiving the support they need for safe, comfortable living. From transfer assistance and light housekeeping to transportation and exercise support, we help make every day easier and safer.',
    image: 'https://images.unsplash.com/photo-1543333995-a78aea2eee50?w=800&h=500&fit=crop',
    color: '#06b6d4',
    benefits: [
      'Maintain independence with professional mobility support',
      'Safe transfer and movement assistance',
      'Light housekeeping and meal preparation',
      'Transportation to appointments and errands',
    ],
    features: [
      { title: 'Transfer Assistance', desc: 'Safe help with getting in and out of bed, chairs, and vehicles.' },
      { title: 'Light Housekeeping', desc: 'Maintaining a clean, safe, and comfortable living environment.' },
      { title: 'Transportation', desc: 'Rides to medical appointments, errands, and social activities.' },
      { title: 'Exercise Support', desc: 'Assistance with prescribed exercises and physical activity.' },
    ],
  },
  'wellness-medication-support': {
    icon: <FaUserFriends />,
    title: 'Wellness Medication Support',
    subtitle: 'Professional medication management for safer, healthier daily living.',
    desc: 'Our Wellness Medication Support service helps individuals manage their medications safely and effectively. From medication reminders and prescription organization to wellness monitoring and safe medication assistance, we provide comprehensive support to ensure medications are taken correctly and on time, promoting better health outcomes and peace of mind.',
    image: '/images/support.jpg',
    color: '#14b8a6',
    benefits: [
      'Safe and organized medication management',
      'Timely reminders to ensure medications are taken as prescribed',
      'Wellness monitoring for better health outcomes',
      'Peace of mind for families and caregivers',
    ],
    features: [
      { title: 'Medication Reminders', desc: 'Timely reminders to ensure medications are taken as prescribed.' },
      { title: 'Prescription Organization', desc: 'Help with organizing and tracking prescription medications.' },
      { title: 'Wellness Monitoring', desc: 'Regular monitoring of health and wellness indicators.' },
      { title: 'Safe Medication Assistance', desc: 'Professional support for safe medication handling and administration.' },
    ],
  },
  'gentle-foot-wellness': {
    icon: <FaHandHoldingHeart />,
    title: 'Gentle Foot Wellness',
    subtitle: 'Maintain comfort and mobility with professional foot wellness support.',
    desc: 'Our Gentle Foot Wellness service helps individuals maintain healthy, comfortable feet while supporting overall mobility and independence. From routine foot care and nail maintenance to hygiene support and comfort monitoring, we provide safe and professional care for everyday wellness.',
    image: '/images/foot.jpg',
    color: '#f97316',
    benefits: [
      'Safe and gentle foot care assistance',
      'Support for nail and skin maintenance',
      'Improved comfort, balance, and mobility',
      'Reduced risk of foot-related discomfort and complications',
    ],
    features: [
      { title: 'Routine Foot Care', desc: 'Professional assistance with regular foot hygiene and care.' },
      { title: 'Nail Maintenance', desc: 'Safe trimming and maintenance of toenails for comfort and health.' },
      { title: 'Skin Care Support', desc: 'Help with moisturizing and monitoring dry or sensitive skin.' },
      { title: 'Comfort Monitoring', desc: 'Observation of foot health concerns to support safe mobility and wellness.' },
    ],
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = serviceData[slug];
  const [featRef, featVisible] = useScrollReveal();

  if (!service) {
    return (
      <>
        <PageHero title="Service Not Found" subtitle="The service you're looking for doesn't exist." />
        <section className="section" style={{ textAlign: 'center' }}>
          <Link to="/services" className="btn btn-primary"><FaArrowLeft /> Back to Services</Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.subtitle}
        breadcrumb={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: service.title },
        ]}
      />

      <section className="service-detail section">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-img-wrap reveal-left">
              <img src={service.image} alt={service.title} className="service-detail-img" />
            </div>
            <div className="service-detail-info reveal-right">
              <div className="service-detail-icon" style={{ background: `${service.color}15`, color: service.color }}>
                {service.icon}
              </div>
              <h2>{service.title}</h2>
              <p className="service-detail-desc">{service.desc}</p>
              <div className="service-detail-cta">
                <Link to="/book" className="btn btn-primary"><FaCalendarCheck /> Book Consultation</Link>
                <Link to="/contact" className="btn btn-outline"><FaPhoneAlt /> Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="service-benefits section">
        <div className="container">
          <div className="section-header reveal">
            <span className="subtitle">&#9733; Key Benefits</span>
            <h2>Why Choose This Service</h2>
          </div>
          <div className="service-benefits-grid">
            {service.benefits.map((b, i) => (
              <div className="service-benefit-card reveal" key={i}>
                <FaCheck className="benefit-check" />
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-features-section section">
        <div className="container">
          <div className="section-header reveal">
            <span className="subtitle">&#9733; What's Included</span>
            <h2>Service Features</h2>
          </div>
          <div className="service-features-detail-grid" ref={featRef}>
            {service.features.map((feat, i) => (
              <div
                className={`service-feature-card reveal ${featVisible ? 'active' : ''}`}
                key={i}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="service-feature-num" style={{ color: service.color }}>0{i + 1}</div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}