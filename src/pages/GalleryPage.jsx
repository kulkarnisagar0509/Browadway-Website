import { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PageHero from '../components/PageHero';
import CTA from '../components/CTA';
import './GalleryPage.css';

const galleryItems = [
  { src: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=400&fit=crop', alt: 'Caregiver assisting senior at home', category: 'care' },
  { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop', alt: 'Health monitoring and support', category: 'care' },
  { src: 'https://plus.unsplash.com/premium_photo-1681996650859-5b3ffaeef241?fm=jpg&q=80&w=600&h=400&fit=crop', alt: 'Compassionate home care visit', category: 'wellness' },
  { src: 'https://plus.unsplash.com/premium_photo-1681967167615-8e9962bf4c90?fm=jpg&q=80&w=600&h=400&fit=crop', alt: 'Nurse visiting senior at home', category: 'community' },
  { src: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop', alt: 'Doctor checking patient vitals', category: 'care' },
  { src: 'https://images.unsplash.com/photo-1543333995-a78aea2eee50?w=600&h=400&fit=crop', alt: 'Wheelchair assistance and mobility support', category: 'community' },
  { src: 'https://images.unsplash.com/photo-1559234938-b60fff04894d?w=600&h=400&fit=crop', alt: 'Senior couple enjoying a walk together', category: 'wellness' },
  { src: 'https://images.unsplash.com/photo-1666887360726-f55472d96c34?w=600&h=400&fit=crop', alt: 'Digital literacy and care technology support', category: 'community' },
];

const categories = [
  { label: 'All', value: 'all' },
  { label: 'Care', value: 'care' },
  { label: 'Wellness', value: 'wellness' },
  { label: 'Community', value: 'community' },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  const filtered = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  const openLightbox = (index) => {
    setLightbox({ items: filtered, index });
  };

  const closeLightbox = () => setLightbox(null);

  const navigateLightbox = (dir) => {
    if (!lightbox) return;
    const newIndex = (lightbox.index + dir + lightbox.items.length) % lightbox.items.length;
    setLightbox({ ...lightbox, index: newIndex });
  };

  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="A glimpse into the dedication and warmth our caregivers bring to every home."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Gallery' }]}
      />

      <section className="gp-section section">
        <div className="container" ref={ref}>
          <div className={`gp-filters ${isVisible ? 'active' : ''}`}>
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={`gp-filter-btn ${activeFilter === cat.value ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="gp-grid">
            {filtered.map((item, i) => (
              <div
                className={`gp-item reveal ${isVisible ? 'active' : ''}`}
                key={`${item.category}-${i}`}
                style={{ transitionDelay: `${i * 0.08}s` }}
                onClick={() => openLightbox(i)}
              >
                <img src={item.src} alt={item.alt} className="gp-img" />
                <div className="gp-overlay">
                  <FaExpand className="gp-expand-icon" />
                  <p>{item.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="gp-lightbox" onClick={closeLightbox}>
          <div className="gp-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="gp-lightbox-close" onClick={closeLightbox} aria-label="Close"><FaTimes /></button>
            <button className="gp-lightbox-nav gp-lightbox-prev" onClick={() => navigateLightbox(-1)} aria-label="Previous"><FaChevronLeft /></button>
            <img src={lightbox.items[lightbox.index].src.replace('w=600&h=400', 'w=1200&h=800')} alt={lightbox.items[lightbox.index].alt} className="gp-lightbox-img" />
            <button className="gp-lightbox-nav gp-lightbox-next" onClick={() => navigateLightbox(1)} aria-label="Next"><FaChevronRight /></button>
            <p className="gp-lightbox-caption">{lightbox.items[lightbox.index].alt}</p>
          </div>
        </div>
      )}

      <CTA />
    </>
  );
}