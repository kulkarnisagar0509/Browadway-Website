import { useState } from 'react';
import { FaCalendarCheck, FaUser, FaPhoneAlt, FaEnvelope, FaClock, FaStickyNote, FaCheck } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PageHero from '../components/PageHero';
import './BookAppointmentPage.css';

const serviceMap = {
  'personal-care': 'Personal Care Assistance',
  'companion': 'Companion Care',
  'dementia': 'Dementia & Memory Care',
  'respite': 'Respite Care',
  '24-hour': '24-Hour Home Care',
  'mobility': 'Mobility & Daily Assistance',
};

const timeMap = {
  'morning': 'Morning (8:00 AM - 12:00 PM)',
  'afternoon': 'Afternoon (12:00 PM - 4:00 PM)',
  'evening': 'Evening (4:00 PM - 8:00 PM)',
};

export default function BookAppointmentPage() {
  const [ref, isVisible] = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', date: '', time: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const filtered = value.replace(/[^0-9+\-() ]/g, '');
      setForm({ ...form, [name]: filtered });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const serviceName = serviceMap[form.service] || form.service;
    const timeName = timeMap[form.time] || form.time;
    const emailSubject = encodeURIComponent(`Appointment Booking Request - ${serviceName}`);
    const emailBody = encodeURIComponent(
      `Hello,\n\nI would like to book a consultation appointment.\n\n` +
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone || 'Not provided'}\n` +
      `Service: ${serviceName}\n` +
      `Preferred Date: ${form.date}\n` +
      `Preferred Time: ${timeName}\n\n` +
      `Additional Notes:\n${form.message || 'None'}\n\n` +
      `Thank you,\n${form.name}`
    );
    window.open(`https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca&su=${emailSubject}&body=${emailBody}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', email: '', phone: '', service: '', date: '', time: '', message: '' });
  };

  const benefits = [
    'Free, no-obligation consultation',
    'Personalized care assessment',
    'Flexible scheduling options',
    'Matched with the right caregiver',
    'No long-term commitments required',
  ];

  return (
    <>
      <PageHero
        title="Book an Appointment"
        subtitle="Schedule your free consultation and take the first step towards compassionate care."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Book Appointment' }]}
      />

      <section className="book-page section">
        <div className="container">
          <div className="book-page-grid" ref={ref}>
            <div className={`book-page-info ${isVisible ? 'active' : ''}`}>
              <h3>Why Choose Broadway Home Care?</h3>
              <p>Our consultation is completely free and comes with no obligations. We take the time to understand your unique needs and create a personalized care plan.</p>
              <ul className="book-page-benefits">
                {benefits.map((b, i) => (
                  <li key={i}><FaCheck className="benefit-icon" />{b}</li>
                ))}
              </ul>

              <div className="book-page-contact">
                <div className="book-page-contact-card">
                  <FaPhoneAlt className="book-page-contact-icon" />
                  <div>
                    <strong>Call Us Directly</strong>
                    <span>+1 (416) 555-0199</span>
                  </div>
                </div>
                <div className="book-page-contact-card">
                  <FaEnvelope className="book-page-contact-icon" />
                  <div>
                    <strong>Email Us</strong>
                    <a href="https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca" target="_blank" rel="noopener noreferrer">info@broadwayhomecare.ca</a>
                  </div>
                </div>
                <div className="book-page-contact-card">
                  <FaClock className="book-page-contact-icon" />
                  <div>
                    <strong>Available</strong>
                    <span>24/7 Care Support</span>
                  </div>
                </div>
              </div>
            </div>

            <form className={`book-page-form ${isVisible ? 'active' : ''}`} onSubmit={handleSubmit}>
              <h3>Schedule Your Free Consultation</h3>
              <p className="book-page-form-intro">Fill in the details below and our care coordinator will contact you within 24 hours.</p>
              <div className="book-form-row">
                <div className="book-form-group">
                  <label htmlFor="bp-name"><FaUser className="book-form-icon" /> Full Name *</label>
                  <input type="text" id="bp-name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                </div>
                <div className="book-form-group">
                  <label htmlFor="bp-email"><FaEnvelope className="book-form-icon" /> Email Address *</label>
                  <input type="email" id="bp-email" name="email" value={form.email} onChange={handleChange} placeholder="Your email address" required />
                </div>
              </div>
              <div className="book-form-row">
                <div className="book-form-group">
                  <label htmlFor="bp-phone"><FaPhoneAlt className="book-form-icon" /> Phone Number</label>
                  <input type="tel" id="bp-phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Your phone number" />
                </div>
                <div className="book-form-group">
                  <label htmlFor="bp-service"><FaStickyNote className="book-form-icon" /> Service Needed *</label>
                  <select id="bp-service" name="service" value={form.service} onChange={handleChange} required>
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
                  <label htmlFor="bp-date"><FaCalendarCheck className="book-form-icon" /> Preferred Date *</label>
                  <input type="date" id="bp-date" name="date" value={form.date} onChange={handleChange} required />
                </div>
                <div className="book-form-group">
                  <label htmlFor="bp-time"><FaClock className="book-form-icon" /> Preferred Time *</label>
                  <select id="bp-time" name="time" value={form.time} onChange={handleChange} required>
                    <option value="">Select a time</option>
                    <option value="morning">Morning (8:00 AM - 12:00 PM)</option>
                    <option value="afternoon">Afternoon (12:00 PM - 4:00 PM)</option>
                    <option value="evening">Evening (4:00 PM - 8:00 PM)</option>
                  </select>
                </div>
              </div>
              <div className="book-form-group">
                <label htmlFor="bp-message">Additional Notes</label>
                <textarea id="bp-message" name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your care needs..." rows={4} />
              </div>
              <button type="submit" className="btn btn-primary book-page-submit"><FaCalendarCheck /> Book Free Consultation</button>
              {submitted && <p className="book-page-success">Your consultation request has been submitted! We'll contact you shortly.</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}