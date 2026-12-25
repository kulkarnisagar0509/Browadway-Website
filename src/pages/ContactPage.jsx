import { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PageHero from '../components/PageHero';
import './ContactPage.css';

const contactInfo = [
  { icon: <FaPhoneAlt />, title: 'Call Us', detail: '+1 (416) 555-0199', sub: 'Available 24/7 for inquiries' },
  { icon: <FaEnvelope />, title: 'Email Us', detail: 'info@broadwayhomecare.ca', sub: 'We respond within 24 hours', link: 'https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca' },
  { icon: <FaMapMarkerAlt />, title: 'Visit Us', detail: '123 Broadway Ave, Toronto, ON', sub: 'M4P 1E2, Canada' },
  { icon: <FaClock />, title: 'Working Hours', detail: 'Mon - Fri: 8:00 AM - 6:00 PM', sub: 'Care available 24/7' },
];

const subjectMap = {
  'general': 'General Inquiry',
  'care': 'Home Care Services',
  'schedule': 'Schedule Consultation',
  'careers': 'Careers',
  'other': 'Other',
};

export default function ContactPage() {
  const [ref, isVisible] = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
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
    const subjectText = subjectMap[form.subject] || form.subject;
    const emailSubject = encodeURIComponent(`Contact Form: ${subjectText}`);
    const emailBody = encodeURIComponent(
      `Hello,\n\nI'm reaching out through the contact form on your website.\n\n` +
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone || 'Not provided'}\n` +
      `Subject: ${subjectText}\n\n` +
      `Message:\n${form.message}\n\n` +
      `Thank you,\n${form.name}`
    );
    window.open(`https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca&su=${emailSubject}&body=${emailBody}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We're here to answer your questions and help you find the right care solution."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
      />

      <section className="contact-page section">
        <div className="container">
          <div className="contact-page-grid" ref={ref}>
            <div className={`contact-page-info ${isVisible ? 'active' : ''}`}>
              {contactInfo.map((info, i) => (
                <div className="contact-page-card" key={i}>
                  <div className="contact-page-icon">{info.icon}</div>
                  <div>
                    <h4>{info.title}</h4>
                    <p className="contact-page-detail">
                      {info.link ? (
                        <a href={info.link} target="_blank" rel="noopener noreferrer">{info.detail}</a>
                      ) : (
                        info.detail
                      )}
                    </p>
                    <p className="contact-page-sub">{info.sub}</p>
                  </div>
                </div>
              ))}

              <div className="contact-page-map">
                <div className="contact-map-placeholder">
                  <FaMapMarkerAlt className="map-pin-icon" />
                  <p>123 Broadway Ave, Toronto, ON</p>
                  <span>Interactive map coming soon</span>
                </div>
              </div>
            </div>

            <form className={`contact-page-form ${isVisible ? 'active' : ''}`} onSubmit={handleSubmit}>
              <h3>Send Us a Message</h3>
              <p className="form-intro">Fill out the form below and we'll get back to you within 24 hours.</p>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cp-name">Full Name *</label>
                  <input type="text" id="cp-name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="cp-email">Email Address *</label>
                  <input type="email" id="cp-email" name="email" value={form.email} onChange={handleChange} placeholder="Your email address" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cp-phone">Phone Number</label>
                  <input
                    type="tel"
                    id="cp-phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cp-subject">Subject *</label>
                  <select id="cp-subject" name="subject" value={form.subject} onChange={handleChange} required>
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="care">Home Care Services</option>
                    <option value="schedule">Schedule Consultation</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="cp-message">Message *</label>
                <textarea id="cp-message" name="message" value={form.message} onChange={handleChange} placeholder="Tell us how we can help you..." rows={5} required />
              </div>
              <button type="submit" className="btn btn-primary contact-page-submit">Send Message</button>
              {submitted && <p className="form-success">Thank you! We'll get back to you shortly.</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}