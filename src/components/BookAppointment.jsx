import { useState } from 'react';
import { FaCalendarCheck, FaUser, FaPhoneAlt, FaEnvelope, FaClock, FaStickyNote } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './BookAppointment.css';

export default function BookAppointment() {
  const [ref, isVisible] = useScrollReveal();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', email: '', phone: '', service: '', date: '', time: '', message: '' });
  };

  return (
    <section id="book" className="book-appointment section">
      <div className="container">
        <div className="section-header reveal">
          <span className="subtitle">&#9733; Book an Appointment</span>
          <h2>Schedule Your Free Consultation</h2>
          <p>Take the first step towards compassionate care. Fill out the form below and we'll get back to you promptly.</p>
        </div>

        <div className="book-grid" ref={ref}>
          <div className={`book-info ${isVisible ? 'active' : ''}`}>
            <div className="book-info-card">
              <FaCalendarCheck className="book-info-icon" />
              <h3>Easy Scheduling</h3>
              <p>Book your consultation in minutes. Our care coordinators will confirm your appointment within 24 hours.</p>
            </div>
            <div className="book-info-card">
              <FaUser className="book-info-icon" />
              <h3>Personalized Assessment</h3>
              <p>We take the time to understand your unique needs and match you with the perfect caregiver.</p>
            </div>
            <div className="book-info-card">
              <FaPhoneAlt className="book-info-icon" />
              <h3>Immediate Support</h3>
              <p>Need urgent care? Call us directly at <strong>+1 (416) 555-0199</strong> for immediate assistance.</p>
            </div>
            <div className="book-info-card">
              <FaClock className="book-info-icon" />
              <h3>Flexible Availability</h3>
              <p>Care is available 24/7. Schedule visits at times that work best for you and your family.</p>
            </div>
          </div>

          <form
            className={`book-form ${isVisible ? 'active' : ''}`}
            onSubmit={handleSubmit}
          >
            <div className="book-form-row">
              <div className="book-form-group">
                <label htmlFor="book-name"><FaUser className="book-form-icon" /> Full Name</label>
                <input
                  type="text"
                  id="book-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="book-form-group">
                <label htmlFor="book-email"><FaEnvelope className="book-form-icon" /> Email Address</label>
                <input
                  type="email"
                  id="book-email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  required
                />
              </div>
            </div>
            <div className="book-form-row">
              <div className="book-form-group">
                <label htmlFor="book-phone"><FaPhoneAlt className="book-form-icon" /> Phone Number</label>
                <input
                  type="tel"
                  id="book-phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
              </div>
              <div className="book-form-group">
                <label htmlFor="book-service"><FaStickyNote className="book-form-icon" /> Service Needed</label>
                <select
                  id="book-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="personal-care">Personal Care Assistance</option>
                  <option value="companion">Companion Care</option>
                  <option value="dementia">Dementia & Memory Care</option>
                  <option value="respite">Respite Care</option>
                  <option value="24-hour">24-Hour Home Care</option>
                  <option value="mobility">Mobility & Daily Assistance</option>
                </select>
              </div>
            </div>
            <div className="book-form-row">
              <div className="book-form-group">
                <label htmlFor="book-date"><FaCalendarCheck className="book-form-icon" /> Preferred Date</label>
                <input
                  type="date"
                  id="book-date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="book-form-group">
                <label htmlFor="book-time"><FaClock className="book-form-icon" /> Preferred Time</label>
                <select
                  id="book-time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a time</option>
                  <option value="morning">Morning (8:00 AM - 12:00 PM)</option>
                  <option value="afternoon">Afternoon (12:00 PM - 4:00 PM)</option>
                  <option value="evening">Evening (4:00 PM - 8:00 PM)</option>
                </select>
              </div>
            </div>
            <div className="book-form-group">
              <label htmlFor="book-message">Additional Notes</label>
              <textarea
                id="book-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your care needs..."
                rows={4}
              />
            </div>
            <button type="submit" className="btn btn-primary book-submit">
              Book Free Consultation
            </button>
            {submitted && (
              <p className="book-success">Your consultation request has been submitted! We'll contact you shortly.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}