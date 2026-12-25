import { useState } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Margaret Thompson',
    role: 'Family Member',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
    text: 'Broadway Home Care has been a blessing for our family. Their caregivers treat my mother with such warmth and respect. We finally have peace of mind knowing she is in great hands.',
    rating: 5,
  },
  {
    name: 'Robert Chen',
    role: 'Client',
    image: 'https://images.unsplash.com/photo-1585240975858-7264fd020798?w=100&h=100&fit=crop&crop=face',
    text: 'After my surgery, Broadway Home Care helped me recover at home with dignity. Their personalized care plan was exactly what I needed. I cannot recommend them enough.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    role: 'Family Member',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop&crop=face',
    text: 'The caregivers are not just professionals — they become like family. My father looks forward to their visits every day. The quality of care is truly outstanding.',
    rating: 5,
  },
  {
    name: 'David MacDonald',
    role: 'Client',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    text: 'I was hesitant about home care at first, but Broadway made the entire process seamless. Their 24/7 support and communication have been exceptional throughout.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [ref, isVisible] = useScrollReveal();

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="testimonials section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="subtitle">&#9733; Testimonials</span>
          <h2>What Our Families Say</h2>
          <p>Hear from the families and individuals who trust Broadway Home Care.</p>
        </div>
        <div className={`testimonial-slider ${isVisible ? 'active' : ''}`}>
          <FaQuoteLeft className="quote-icon" />
          <div className="testimonial-card">
            <div className="testimonial-stars">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <p className="testimonial-text">{testimonials[current].text}</p>
            <div className="testimonial-author">
              <img
                src={testimonials[current].image}
                alt={testimonials[current].name}
                className="testimonial-avatar"
              />
              <div>
                <strong>{testimonials[current].name}</strong>
                <span>{testimonials[current].role}</span>
              </div>
            </div>
          </div>
          <div className="testimonial-nav">
            <button onClick={prev} className="nav-btn" aria-label="Previous testimonial">
              <FaChevronLeft />
            </button>
            <div className="testimonial-dots">
              {testimonials.map((_, i) => (
                <span
                  key={i}
                  className={`dot ${i === current ? 'active' : ''}`}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>
            <button onClick={next} className="nav-btn" aria-label="Next testimonial">
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}