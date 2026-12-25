import { FaCalendarCheck, FaClipboardCheck, FaFileAlt, FaHeartbeat } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CareProcess.css';

const steps = [
  { icon: <FaCalendarCheck />, num: '01', title: 'Schedule Consultation', desc: 'Reach out to us for a free, no-obligation consultation about your care needs.' },
  { icon: <FaClipboardCheck />, num: '02', title: 'Personalized Assessment', desc: 'We visit your home to understand the unique needs, preferences, and environment.' },
  { icon: <FaFileAlt />, num: '03', title: 'Customized Care Plan', desc: 'Together, we create a personalized care plan tailored to your specific requirements.' },
  { icon: <FaHeartbeat />, num: '04', title: 'Compassionate Care Begins', desc: 'Your dedicated caregiver starts providing the compassionate care your family deserves.' },
];

export default function CareProcess() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="care-process section">
      <div className="container">
        <div className="section-header reveal">
          <span className="subtitle">&#9733; Our Process</span>
          <h2>How Our Care Process Works</h2>
          <p>Getting started with Broadway Home Care is simple and stress-free.</p>
        </div>
        <div className="process-timeline" ref={ref}>
          {steps.map((step, i) => (
            <div
              className={`process-step reveal ${isVisible ? 'active' : ''}`}
              key={i}
              style={{ transitionDelay: `${i * 0.2}s` }}
            >
              <div className="step-connector">
                {i < steps.length - 1 && <div className="connector-line" />}
              </div>
              <div className="step-content">
                <div className="step-number">{step.num}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}