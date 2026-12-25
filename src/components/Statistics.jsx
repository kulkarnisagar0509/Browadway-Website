import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';
import { FaUsers, FaAward, FaClock, FaHeart } from 'react-icons/fa';
import './Statistics.css';

const stats = [
  { icon: <FaUsers />, value: 500, suffix: '+', label: 'Families Supported' },
  { icon: <FaAward />, value: 10, suffix: '+', label: 'Years Experience' },
  { icon: <FaClock />, value: 24, suffix: '/7', label: 'Care Availability' },
  { icon: <FaHeart />, value: 100, suffix: '%', label: 'Compassion-Focused Care' },
];

function StatCard({ icon, value, suffix, label, isVisible }) {
  const count = useCountUp(value, 2000, isVisible);
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Statistics() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="statistics section">
      <div className="container" ref={ref}>
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}