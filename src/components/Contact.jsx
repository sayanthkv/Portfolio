import React, { useState } from "react";
import { personalInfo, isPlaceholderUrl, formatExternalUrl } from "../data/portfolioData";
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  AlertCircle,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Info
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Contact({ onOpenPlaceholderModal }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isEmailPlaceholder = isPlaceholderUrl(personalInfo.email);
  const isGithubPlaceholder = isPlaceholderUrl(personalInfo.github);
  const isLinkedinPlaceholder = isPlaceholderUrl(personalInfo.linkedin);

  const githubUrl = formatExternalUrl(personalInfo.github);
  const linkedinUrl = formatExternalUrl(personalInfo.linkedin);

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      errors.message = "Please write a message.";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message should be at least 10 characters long.";
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitFeedback({
        status: "notice",
        senderName: formData.name,
        senderEmail: formData.email,
        subject: formData.subject || "Portfolio Contact Inquiry",
        messageText: formData.message
      });
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleMailtoDirect = () => {
    if (!submitFeedback) return;
    const subject = encodeURIComponent(submitFeedback.subject);
    const body = encodeURIComponent(
      `From: ${submitFeedback.senderName} (${submitFeedback.senderEmail})\n\nMessage:\n${submitFeedback.messageText}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSocialClick = (e, platform, rawUrl) => {
    if (isPlaceholderUrl(rawUrl)) {
      e.preventDefault();
      onOpenPlaceholderModal({
        title: `${platform} Link Placeholder`,
        message: `You clicked on Sayanth's ${platform} profile link. A clearly labeled placeholder is configured until you plug in your actual profile URL.`,
        codeSnippet: `// Open src/data/portfolioData.js and update:\n${platform.toLowerCase()}: "https://${platform.toLowerCase()}.com/your-username",`,
        fallbackUrl: null
      });
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">Get in Touch</div>
          <h2 className="section-title">Have a project or opportunity in mind?</h2>
          <p className="section-subtitle">
            I'm open to connecting with developers, collaborating on projects, and exploring opportunities to grow as a full-stack developer.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="contact-info-panel glass-card">
            <h3 className="contact-panel-title">Let's Connect</h3>
            <p className="contact-panel-desc">
              Whether you're hiring an intern, looking to build an application, or just want to talk about full-stack web development, feel free to reach out.
            </p>

            <div className="contact-channels-list">
              {/* Email Item */}
              <div className="channel-item">
                <div className="channel-icon-box">
                  <Mail size={18} />
                </div>
                <div className="channel-content">
                  <span className="channel-label">Email Address</span>
                  <div className="email-copy-row">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="channel-value email-link-hover"
                      title="Click to send email directly"
                    >
                      {personalInfo.email}
                    </a>
                    <button
                      className="copy-btn"
                      onClick={handleCopyEmail}
                      title="Copy email to clipboard"
                      aria-label="Copy email"
                    >
                      {copiedEmail ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
                    </button>
                  </div>
                  {isEmailPlaceholder ? (
                    <span className="placeholder-tag-label">[Placeholder Email]</span>
                  ) : (
                    <span className="active-tag-label">✓ Active &amp; Clickable</span>
                  )}
                </div>
              </div>

              {/* Location Item */}
              <div className="channel-item">
                <div className="channel-icon-box">
                  <MapPin size={18} />
                </div>
                <div className="channel-content">
                  <span className="channel-label">Base Location</span>
                  <span className="channel-value">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Social Profile Links */}
            <div className="social-profiles-box">
              <span className="social-box-title">Professional Profiles</span>
              <div className="social-pill-group">
                {/* GitHub */}
                <a
                  href={githubUrl || "#"}
                  target={isGithubPlaceholder ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="social-profile-pill"
                  onClick={(e) => handleSocialClick(e, "GitHub", personalInfo.github)}
                  aria-label="GitHub profile link"
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                  {isGithubPlaceholder ? (
                    <span className="pill-badge">Placeholder</span>
                  ) : (
                    <span className="pill-badge pill-badge-connected">Connected</span>
                  )}
                </a>

                {/* LinkedIn */}
                <a
                  href={linkedinUrl || "#"}
                  target={isLinkedinPlaceholder ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="social-profile-pill"
                  onClick={(e) => handleSocialClick(e, "LinkedIn", personalInfo.linkedin)}
                  aria-label="LinkedIn profile link"
                >
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                  {isLinkedinPlaceholder ? (
                    <span className="pill-badge">Placeholder</span>
                  ) : (
                    <span className="pill-badge pill-badge-connected">Connected</span>
                  )}
                </a>
              </div>
            </div>

            {/* Response Time & Status */}
            <div className="contact-status-card">
              <div className="status-flex">
                <span className="pulse-dot" />
                <span className="status-title">Active Response Window</span>
              </div>
              <p className="status-text">
                Currently actively developing projects and responding to internship and development inquiries.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form with Validation & Feedback */}
          <div className="contact-form-panel glass-card">
            <h3 className="form-panel-title">Send a Message</h3>

            {submitFeedback ? (
              <div className="form-feedback-card">
                <div className="feedback-icon-banner">
                  <Info size={24} className="text-indigo" />
                </div>
                <h4 className="feedback-heading">Form Validated Cleanly!</h4>
                <p className="feedback-desc">
                  Thank you, <strong>{submitFeedback.senderName}</strong>. Your message was checked and formatted successfully.
                </p>

                <div className="backend-notice-box">
                  <div className="notice-header">
                    <AlertCircle size={15} className="text-amber" />
                    <span>HONEST DEMO NOTICE</span>
                  </div>
                  <p className="notice-text">
                    This portfolio runs client-side without an active third-party mail API key attached yet. To ensure your message reaches Sayanth right now at <strong>{personalInfo.email}</strong>, you can open it in your email client:
                  </p>
                  <button className="btn btn-primary btn-sm w-full" onClick={handleMailtoDirect}>
                    <Mail size={15} />
                    <span>Open in My Mail App (Pre-filled)</span>
                  </button>
                </div>

                <button
                  className="btn btn-outline btn-sm reset-btn"
                  onClick={() => {
                    setSubmitFeedback(null);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {/* Name Field */}
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Johnson"
                    className={`form-input ${formErrors.name ? "input-error" : ""}`}
                  />
                  {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                </div>

                {/* Email Field */}
                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className={`form-input ${formErrors.email ? "input-error" : ""}`}
                  />
                  {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                </div>

                {/* Subject Field (Optional) */}
                <div className="form-group">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject <span className="optional-label">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity, project inquiry, etc."
                    className="form-input"
                  />
                </div>

                {/* Message Field */}
                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Your Message <span className="required">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className={`form-textarea ${formErrors.message ? "input-error" : ""}`}
                  />
                  {formErrors.message && <span className="error-message">{formErrors.message}</span>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                  disabled={isSubmitting}
                  id="contact-submit-btn"
                >
                  {isSubmitting ? (
                    <span>Validating...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

                <p className="form-disclaimer">
                  Frontend validation active. Connect Formspree or EmailJS when ready for production delivery.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
