import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FAQ.css';

const faqs = [
  {
    q: 'What types of home care services does Broadway Home Care offer?',
    a: 'We offer a comprehensive range of services including personal care assistance, companion care, dementia and memory care, respite care, 24-hour home care, and mobility and daily assistance. Each service is personalized to meet the unique needs of our clients.',
  },
  {
    q: 'How do I get started with home care services?',
    a: 'Getting started is simple. Contact us for a free consultation, and our team will schedule an in-home assessment to understand your needs. From there, we create a customized care plan and match you with the right caregiver.',
  },
  {
    q: 'Are your caregivers trained and certified?',
    a: 'Absolutely. All our caregivers undergo rigorous screening, background checks, and comprehensive training. They are certified, insured, and committed to providing the highest standard of compassionate care.',
  },
  {
    q: 'Can I customize the care schedule for my loved one?',
    a: 'Yes, we offer flexible scheduling options to fit your family\'s needs. Whether you need a few hours a week or 24/7 care, we work with you to create a schedule that works best.',
  },
  {
    q: 'What makes Broadway Home Care different from other agencies?',
    a: 'Our approach is truly personalized. We focus on building genuine relationships, providing consistent caregivers, maintaining open communication with families, and delivering care that prioritizes dignity, comfort, and quality of life.',
  },
  {
    q: 'Do you provide care for individuals with dementia?',
    a: 'Yes, we have specialized caregivers trained in dementia and memory care. They understand the unique challenges and provide patient, compassionate support that ensures safety and enhances quality of life.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <section className="faq section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="subtitle">&#9733; Frequently Asked Questions</span>
          <h2>Questions Families Ask Us</h2>
          <p>Find answers to common questions about our home care services.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div
              className={`faq-item ${isVisible ? 'active' : ''} ${open === i ? 'open' : ''}`}
              key={i}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <button className="faq-question" onClick={() => toggle(i)}>
                <span>{faq.q}</span>
                <FaChevronDown className="faq-chevron" />
              </button>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}