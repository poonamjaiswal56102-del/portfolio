import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const { heading, subtitle, email, phone, location, formEndpoint } =
    portfolioData.contact;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formState.name.trim();
    const senderEmail = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (!name || !senderEmail || !subject || !message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields before sending your message.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!formEndpoint) {
      setStatus({
        type: 'info',
        message:
          'Backend form endpoint is not configured yet (set contact.formEndpoint in src/data/portfolioData.js). You can send directly via your email app below.',
      });
      return;
    }

    try {
      setSubmitting(true);
      setStatus({ type: 'idle', message: '' });

      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email: senderEmail, subject, message }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to send right now. Please email directly using the email link.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.div
          className="section-header section-header-center"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">
            Let&apos;s Create Something <span className="pink-accent">Great</span> Together.
          </h2>
          <p className="section-subtitle">{subtitle}</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-details"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-info-item">
              <div className="contact-icon-box" aria-hidden="true">
                <Mail size={19} strokeWidth={1.8} />
              </div>
              <div>
                <span className="contact-label">Email</span>
                <a href={`mailto:${email}`} className="contact-value contact-link">
                  {email}
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-box" aria-hidden="true">
                <Phone size={19} strokeWidth={1.8} />
              </div>
              <div>
                <span className="contact-label">Phone</span>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="contact-value contact-link">
                  {phone}
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-box" aria-hidden="true">
                <MapPin size={19} strokeWidth={1.8} />
              </div>
              <div>
                <span className="contact-label">Location</span>
                <p className="contact-value">{location}</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                placeholder="Internship / Project / Inquiry"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={formState.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary contact-submit-btn"
              disabled={submitting}
            >
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              <Send size={16} aria-hidden="true" />
            </button>

            {status.type !== 'idle' && (
              <div
                className={`form-feedback form-feedback-${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={17} aria-hidden="true" />
                ) : (
                  <AlertCircle size={17} aria-hidden="true" />
                )}
                <div>
                  <p>{status.message}</p>
                  {status.type === 'info' && (
                    <a href={buildMailtoHref()} className="mailto-fallback-link">
                      Open in Email App &rarr;
                    </a>
                  )}
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
