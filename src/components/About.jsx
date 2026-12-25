import { Link } from 'react-router-dom';
import { FaCheck, FaHeart } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

const features = [
  'Licensed & Insured Caregivers',
  'Personalized Care Approach',
  '24/7 Availability & Support',
  'Family-Centered Philosophy',
];

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="about section">
      <div className="container about-grid" ref={ref}>
        <div className={`about-images ${isVisible ? 'active' : ''}`}>
          <div className="about-img-main">
            <img
              src="https://images.unsplash.com/photo-1559234938-b60fff04894d?w=500&h=600&fit=crop"
              alt="Senior couple receiving compassionate care"
              className="about-img-1"
            />
          </div>
          <div className="about-img-side">
            <img
              src="https://images.unsplash.com/photo-1666887360726-f55472d96c34?w=300&h=350&fit=crop"
              alt="Care technology and support for seniors"
              className="about-img-2"
            />
          </div>
          <div className="about-experience-badge">
            <span className="badge-number">10+</span>
            <span className="badge-text">Years of<br />Experience</span>
          </div>
          <div className="about-floating-card">
            <FaHeart className="about-floating-icon" />
            <div>
              <strong>100% Compassion</strong>
              <span>In Every Visit</span>
            </div>
          </div>
        </div>
        <div className={`about-content ${isVisible ? 'active' : ''}`}>
          <span className="subtitle">&#9733; About Broadway Home Care</span>
          <h2>Care That Feels Personal, Compassionate & Supportive</h2>
          <p className="about-lead">
            For over a decade, Broadway Home Care has been the trusted choice for families
            across Canada seeking premium in-home care services for their loved ones.
          </p>
          <p className="about-text">
            We believe that every individual deserves to live with dignity, comfort, and
            independence — right in the place they call home. Our dedicated caregivers are
            carefully selected and trained to provide personalized care that makes a real
            difference in the lives of those we serve.
          </p>
          <ul className="about-features">
            {features.map((f, i) => (
              <li key={i}>
                <FaCheck className="feature-check" />
                {f}
              </li>
            ))}
          </ul>
          <Link to="/about" className="btn btn-primary">Learn More About Us</Link>
        </div>
      </div>
    </section>
  );
}