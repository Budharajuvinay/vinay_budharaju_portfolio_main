import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profileData } from '../data/portfolioData.js';
import { useInView } from '../utils/useInView.js';
import '../styles/Contact.css';

// ============================================================================
// CONTACT FORM INTEGRATION POINT
// Set CONTACT_API_ENDPOINT to your Formspree, EmailJS, or custom backend URL.
// Example: const CONTACT_API_ENDPOINT = 'https://formspree.io/f/your-form-id';
// When empty (''), the form validates inputs and provides a direct mailto:
// launch instead of faking a background submission.
// ============================================================================
const CONTACT_API_ENDPOINT = '';

const initialFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [sectionRef, isVisible] = useInView();
  const [formData, setFormData] = useState(initialFormState);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState({
    type: 'idle',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validate = () => {
    const errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return errors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before sending.',
      });
      return;
    }

    if (!CONTACT_API_ENDPOINT) {
      setSubmitStatus({
        type: 'integration_ready',
        message:
          'Ready to send via your default email client. Click the link below to open your pre-filled message.',
      });
      return;
    }

    setSubmitStatus({ type: 'submitting', message: 'Sending your message...' });

    try {
      const response = await fetch(CONTACT_API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setFormData(initialFormState);
      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Unable to reach the email service right now. Please email directly using the address on the left.',
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(profileData.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-block section-block--alt"
    >
      <div className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">07. Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s Work Together.
          </h2>
          <p className="section-subtitle">
            Open to Full Stack, Frontend (React.js), and Java Developer
            opportunities, internships, and technical collaborations.
          </p>
        </div>

        <div className="contact-grid">
          {/* Editorial Direct Channels Panel */}
          <aside className="contact-info-panel" aria-label="Direct contact channels">
            <div className="contact-availability">
              <span className="availability-dot" aria-hidden="true" />
              <span className="availability-text">
                Open for Software Engineering Roles
              </span>
            </div>

            <div className="contact-panel-intro">
              <h3 className="contact-panel-title">Direct Channels</h3>
              <p className="contact-panel-copy">
                Reach out directly by email or phone, or connect across my
                developer profiles.
              </p>
            </div>

            <ul className="contact-details-list">
              <li className="contact-detail-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <div className="contact-detail-body">
                    <span className="contact-detail-label">Email</span>
                    <a
                      href={profileData.socialLinks.email}
                      className="contact-detail-link"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-action-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </li>

              <li className="contact-detail-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Phone size={16} />
                  </span>
                  <div className="contact-detail-body">
                    <span className="contact-detail-label">Phone</span>
                    <a
                      href={`tel:${profileData.phone.replace(/[^+\d]/g, '')}`}
                      className="contact-detail-link tabular-nums"
                    >
                      {profileData.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-action-btn"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </li>

              <li className="contact-detail-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Github size={16} />
                  </span>
                  <div className="contact-detail-body">
                    <span className="contact-detail-label">GitHub</span>
                    <a
                      href={profileData.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-detail-link"
                    >
                      github.com/Budharajuvinay
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={15} className="contact-row-arrow" aria-hidden="true" />
              </li>

              <li className="contact-detail-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Linkedin size={16} />
                  </span>
                  <div className="contact-detail-body">
                    <span className="contact-detail-label">LinkedIn</span>
                    <a
                      href={profileData.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-detail-link"
                    >
                      linkedin.com/in/budharaju-vinay
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={15} className="contact-row-arrow" aria-hidden="true" />
              </li>

              <li className="contact-detail-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Code2 size={16} />
                  </span>
                  <div className="contact-detail-body">
                    <span className="contact-detail-label">LeetCode</span>
                    <a
                      href={profileData.socialLinks.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-detail-link"
                    >
                      leetcode.com/u/budharajuvinay123
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={15} className="contact-row-arrow" aria-hidden="true" />
              </li>

              <li className="contact-detail-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <MapPin size={16} />
                  </span>
                  <div className="contact-detail-body">
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">
                      {profileData.location}
                    </span>
                  </div>
                </div>
              </li>
            </ul>
          </aside>

          {/* Architectural Contact Form */}
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact message form"
          >
            <div className="contact-form-header">
              <h3 className="contact-form-title">Send a Message</h3>
              <span className="contact-form-note">Direct Inbox</span>
            </div>

            <div className="form-row-split">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'error-name' : undefined}
                  className={`form-input ${
                    fieldErrors.name ? 'form-input--error' : ''
                  }`}
                />
                {fieldErrors.name && (
                  <span id="error-name" className="form-error-text">
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                  className={`form-input ${
                    fieldErrors.email ? 'form-input--error' : ''
                  }`}
                />
                {fieldErrors.email && (
                  <span id="error-email" className="form-error-text">
                    {fieldErrors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Role inquiry, collaboration, or project discussion"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? 'error-subject' : undefined}
                className={`form-input ${
                  fieldErrors.subject ? 'form-input--error' : ''
                }`}
              />
              {fieldErrors.subject && (
                <span id="error-subject" className="form-error-text">
                  {fieldErrors.subject}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about the opportunity or project..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                className={`form-textarea ${
                  fieldErrors.message ? 'form-input--error' : ''
                }`}
              />
              {fieldErrors.message && (
                <span id="error-message" className="form-error-text">
                  {fieldErrors.message}
                </span>
              )}
            </div>

            {submitStatus.type !== 'idle' && (
              <div
                className={`form-status-banner form-status-banner--${submitStatus.type}`}
                role="status"
                aria-live="polite"
              >
                {submitStatus.type === 'error' ? (
                  <AlertCircle size={18} className="status-icon" aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={18} className="status-icon" aria-hidden="true" />
                )}
                <div className="status-content">
                  <p>{submitStatus.message}</p>
                  {submitStatus.type === 'integration_ready' && (
                    <a href={buildMailtoHref()} className="status-mailto-link">
                      Open pre-filled email to {profileData.email}
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="form-submit-row">
              <button
                type="submit"
                className="btn btn-primary contact-submit-btn"
                disabled={submitStatus.type === 'submitting'}
              >
                <Send size={16} aria-hidden="true" />
                <span>
                  {submitStatus.type === 'submitting'
                    ? 'Sending...'
                    : 'Send Message'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
