import { FaCheck, FaHeart, FaUsers, FaAward, FaShieldAlt, FaHandHoldingHeart, FaClock, FaStar } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PageHero from '../components/PageHero';
import CTA from '../components/CTA';
import './AboutPage.css';

const values = [
  { icon: <FaHeart />, title: 'Compassion', desc: 'Every interaction is guided by genuine care, empathy, and understanding for our clients and their families.' },
  { icon: <FaShieldAlt />, title: 'Trust', desc: 'We build lasting relationships through transparency, reliability, and unwavering commitment to excellence.' },
  { icon: <FaUsers />, title: 'Family-Centered', desc: 'We treat every client like family, ensuring personalized care that respects individual dignity and preferences.' },
  { icon: <FaAward />, title: 'Excellence', desc: 'Our rigorous standards and continuous training ensure the highest quality of care in every visit.' },
];

const team = [
  { name: 'Dr. Sarah Mitchell', role: 'Director of Care', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face', desc: 'Over 15 years of experience in geriatric care and home health management.' },
  { name: 'James Robertson', role: 'Lead Care Coordinator', image: 'https://images.unsplash.com/photo-1585240975858-7264fd020798?w=400&h=400&fit=crop&crop=face', desc: 'Passionate about matching families with the perfect caregivers for their unique needs.' },
  { name: 'Priya Sharma', role: 'Senior Caregiver', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face', desc: 'Certified dementia care specialist with a decade of hands-on caregiving experience.' },
  { name: 'Michael Thompson', role: 'Operations Manager', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face', desc: 'Ensures seamless service delivery and 24/7 operational support for all clients.' },
];

const milestones = [
  { year: '2014', event: 'Founded in Toronto with a mission to provide premium home care' },
  { year: '2016', event: 'Expanded services to include specialized dementia and memory care' },
  { year: '2018', event: 'Reached 200+ families served across the Greater Toronto Area' },
  { year: '2020', event: 'Launched 24/7 care availability and virtual consultation services' },
  { year: '2023', event: 'Celebrated 500+ families supported and expanded to multiple Ontario regions' },
  { year: '2025', event: 'Recognized as a top-rated home care provider in Canada' },
];

const features = [
  'Licensed & Insured Caregivers',
  'Personalized Care Approach',
  '24/7 Availability & Support',
  'Family-Centered Philosophy',
  'Background-Checked Professionals',
  'Continuous Training Programs',
];

export default function AboutPage() {
  const [valRef, valVisible] = useScrollReveal();
  const [teamRef, teamVisible] = useScrollReveal();
  const [timelineRef, timelineVisible] = useScrollReveal();

  return (
    <>
      <PageHero
        title="About Broadway Home Care"
        subtitle="Over a decade of compassionate care, building trust with families across Canada."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
      />

      {/* Mission Section */}
      <section className="about-mission section">
        <div className="container about-mission-grid">
          <div className="about-mission-images reveal-left">
            <img
              src="https://images.unsplash.com/photo-1676281050264-178eff38874a?w=600&h=500&fit=crop"
              alt="Professional caregiver assisting senior with mobility"
              className="about-mission-img"
            />
            <div className="about-mission-badge">
              <span className="badge-number">10+</span>
              <span className="badge-text">Years of<br />Trusted Care</span>
            </div>
          </div>
          <div className="about-mission-content reveal-right">
            <span className="subtitle">&#9733; Our Mission</span>
            <h2>Dedicated to Enhancing Lives Through Compassionate Home Care</h2>
            <p className="about-lead">
              At Broadway Home Care, we believe that every individual deserves to live with dignity,
              comfort, and independence — right in the place they call home.
            </p>
            <p className="about-text">
              Founded in Toronto, our team of certified caregivers and healthcare professionals
              has been dedicated to providing personalized, high-quality home care services. We
              understand that each family's needs are unique, which is why we take the time to
              create tailored care plans that truly make a difference.
            </p>
            <ul className="about-features">
              {features.map((f, i) => (
                <li key={i}><FaCheck className="feature-check" />{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values section">
        <div className="container">
          <div className="section-header reveal">
            <span className="subtitle">&#9733; Our Core Values</span>
            <h2>The Principles That Guide Everything We Do</h2>
          </div>
          <div className="values-grid" ref={valRef}>
            {values.map((val, i) => (
              <div
                className={`value-card reveal ${valVisible ? 'active' : ''}`}
                key={i}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="value-icon">{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="about-timeline section">
        <div className="container">
          <div className="section-header reveal">
            <span className="subtitle">&#9733; Our Journey</span>
            <h2>A Decade of Growth & Compassionate Care</h2>
          </div>
          <div className="timeline" ref={timelineRef}>
            {milestones.map((m, i) => (
              <div
                className={`timeline-item reveal ${timelineVisible ? 'active' : ''}`}
                key={i}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className="timeline-year">{m.year}</div>
                <div className="timeline-content">
                  <p>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team section">
        <div className="container">
          <div className="section-header reveal">
            <span className="subtitle">&#9733; Our Team</span>
            <h2>Meet the People Behind Your Care</h2>
            <p>Our experienced leadership team is dedicated to delivering the highest standard of home care.</p>
          </div>
          <div className="team-grid" ref={teamRef}>
            {team.map((member, i) => (
              <div
                className={`team-card reveal ${teamVisible ? 'active' : ''}`}
                key={i}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className="team-img-wrap">
                  <img src={member.image} alt={member.name} className="team-img" />
                </div>
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}