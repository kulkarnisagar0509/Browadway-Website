import { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const contactInfo = [
  {
    icon: <FaPhoneAlt />,
    title: 'Call Us',
    detail: '+1 (416) 555-0199',
    sub: 'Available 24/7 for inquiries',
  },
  {
    icon: <FaEnvelope />,
    title: 'Email Us',
    detail: 'info@broadwayhomecare.ca',
    link: 'https://mail.google.com/mail/?view=cm&to=info@broadwayhomecare.ca',
    sub: 'We respond within 24 hours',
  },
  {
    icon: <FaMapMarkerAlt />,
    title: 'Visit Us',
    detail: '123 Broadway Ave, Toronto, ON',
    sub: 'M4P 1E2, Canada',
  },
  {
    icon: <FaClock />,
    title: 'Working Hours',
    detail: 'Mon - Fri: 8:00 AM - 6:00 PM',
    sub: 'Care available 24/7',
  },
];

export default function Contact() {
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
    const subjectText = form.subject || 'Contact Form Submission';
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
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header reveal">
          <span className="subtitle">&#9733; Contact Us</span>
          <h2>Get In Touch With Our Team</h2>
          <p>We're here to answer your questions and help you find the right care solution.</p>
        </div>

        <div className="contact-grid" ref={ref}>
          <div className={`contact-info ${isVisible ? 'active' : ''}`}>
            {contactInfo.map((info, i) => (
              <div className="contact-info-card" key={i}>
                <div className="contact-info-icon">{info.icon}</div>
                <div>
                  <h4>{info.title}</h4>
                  <p className="contact-detail">
                    {info.link ? (
                      <a href={info.link} target="_blank" rel="noopener noreferrer">{info.detail}</a>
                    ) : (
                      info.detail
                    )}
                  </p>
                  <p className="contact-sub">{info.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            className={`contact-form ${isVisible ? 'active' : ''}`}
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                >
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
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us how we can help you..."
                rows={5}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary contact-submit">
              Send Message
            </button>
            {submitted && (
              <p className="form-success">Thank you! We'll get back to you shortly.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}