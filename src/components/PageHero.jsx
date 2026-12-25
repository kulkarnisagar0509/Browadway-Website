import { Link } from 'react-router-dom';
import './PageHero.css';

export default function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <section className="page-hero">
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        {breadcrumb && (
          <div className="page-breadcrumb">
            {breadcrumb.map((item, i) => (
              <span key={i}>
                {item.path ? (
                  <Link to={item.path}>{item.label}</Link>
                ) : (
                  item.label
                )}
                {i < breadcrumb.length - 1 && <span className="breadcrumb-sep">/</span>}
              </span>
            ))}
          </div>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}