import React from "react";
import { personalInfo, isPlaceholderUrl, formatExternalUrl } from "../data/portfolioData";
import {
  ArrowRight,
  Mail,
  MapPin,
  Terminal,
  Database,
  Server,
  Atom,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Hero({ onOpenPlaceholderModal }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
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
    // If not placeholder, standard <a> behavior will smoothly open the link!
  };

  const githubUrl = formatExternalUrl(personalInfo.github);
  const linkedinUrl = formatExternalUrl(personalInfo.linkedin);
  const emailMailto = `mailto:${personalInfo.email}`;

  const isEmailPlaceholder = isPlaceholderUrl(personalInfo.email);
  const isGithubPlaceholder = isPlaceholderUrl(personalInfo.github);
  const isLinkedinPlaceholder = isPlaceholderUrl(personalInfo.linkedin);

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Left Column: Introduction & Call to Actions */}
        <div className="hero-content">
          {/* Availability Status Badge */}
          <div className="hero-status-wrapper">
            <div className="status-indicator">
              <span className="pulse-dot"></span>
              <span>{personalInfo.role}</span>
            </div>
            <div className="location-badge">
              <MapPin size={13} />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">{personalInfo.name}</span>.
          </h1>

          {/* Professional Headline */}
          <h2 className="hero-headline">
            {personalInfo.headline}
          </h2>

          {/* Supporting Description */}
          <p className="hero-description">
            {personalInfo.heroDescription}
          </p>

          {/* Call to Actions */}
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => scrollTo("projects")}
              id="hero-explore-btn"
            >
              <span>Explore My Projects</span>
              <ArrowRight size={17} />
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => scrollTo("contact")}
              id="hero-contact-btn"
            >
              <span>Contact Me</span>
              <Mail size={16} />
            </button>
          </div>

          {/* Quick Connect & Real Social Links */}
          <div className="hero-socials-bar">
            <span className="socials-label">Connect:</span>
            <div className="socials-links">
              {/* GitHub */}
              <a
                href={githubUrl || "#"}
                target={isGithubPlaceholder ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="social-icon-btn"
                onClick={(e) => handleSocialClick(e, "GitHub", personalInfo.github)}
                title={isGithubPlaceholder ? "GitHub (Placeholder)" : "Visit GitHub Profile"}
                aria-label="GitHub profile link"
              >
                <GithubIcon size={18} />
              </a>

              {/* LinkedIn */}
              <a
                href={linkedinUrl || "#"}
                target={isLinkedinPlaceholder ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="social-icon-btn"
                onClick={(e) => handleSocialClick(e, "LinkedIn", personalInfo.linkedin)}
                title={isLinkedinPlaceholder ? "LinkedIn (Placeholder)" : "Visit LinkedIn Profile"}
                aria-label="LinkedIn profile link"
              >
                <LinkedinIcon size={18} />
              </a>

              {/* Email */}
              <a
                href={isEmailPlaceholder ? "#" : emailMailto}
                className="social-icon-btn"
                onClick={(e) => handleSocialClick(e, "Email", personalInfo.email)}
                title={isEmailPlaceholder ? "Email (Placeholder)" : `Send email to ${personalInfo.email}`}
                aria-label="Email link"
              >
                <Mail size={18} />
              </a>
            </div>

            <span className="social-badge-note">
              {!isGithubPlaceholder && !isLinkedinPlaceholder
                ? "✓ Real profiles connected"
                : "Click any icon to connect"}
            </span>
          </div>
        </div>

        {/* Right Column: Monogram & Developer Terminal Showcase (No Fake Photo) */}
        <div className="hero-visual">
          <div className="code-card-wrapper">
            {/* Ambient subtle glow ring */}
            <div className="code-card-glow" />

            <div className="code-terminal-card glass-card">
              {/* Terminal Window Header */}
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="terminal-title-tab">
                  <Terminal size={13} />
                  <span>sayanth.developer.js</span>
                </div>
                <div className="terminal-tag">MERN</div>
              </div>

              {/* Terminal Body with Monogram & Code snippet */}
              <div className="terminal-body">
                {/* Central Monogram Emblem */}
                <div className="terminal-monogram-banner">
                  <div className="monogram-symbol">
                    <span className="monogram-letters">SKV</span>
                  </div>
                  <div className="monogram-details">
                    <span className="monogram-name">Sayanth KV</span>
                    <span className="monogram-role">Full-Stack Web Engineering</span>
                  </div>
                </div>

                {/* Code syntax block */}
                <div className="code-syntax-block">
                  <div className="code-line">
                    <span className="code-keyword">const</span>{" "}
                    <span className="code-var">developer</span> = &#123;
                  </div>
                  <div className="code-line indent-1">
                    <span className="code-prop">name:</span>{" "}
                    <span className="code-string">"Sayanth KV"</span>,
                  </div>
                  <div className="code-line indent-1">
                    <span className="code-prop">focus:</span>{" "}
                    <span className="code-string">"Full-Stack MERN Architecture"</span>,
                  </div>
                  <div className="code-line indent-1">
                    <span className="code-prop">stack:</span> [
                    <span className="code-accent">"React"</span>,{" "}
                    <span className="code-accent">"Node.js"</span>,{" "}
                    <span className="code-accent">"Express"</span>,{" "}
                    <span className="code-accent">"MongoDB"</span>
                    ],
                  </div>
                  <div className="code-line indent-1">
                    <span className="code-prop">internship:</span>{" "}
                    <span className="code-string">"Softoniics, Calicut"</span>,
                  </div>
                  <div className="code-line indent-1">
                    <span className="code-prop">passionateAbout:</span>{" "}
                    <span className="code-string">"Clean APIs & Responsive UI"</span>
                  </div>
                  <div className="code-line">&#125;;</div>
                </div>

                {/* Live Terminal Status Strip */}
                <div className="terminal-footer-strip">
                  <div className="tech-pills-row">
                    <span className="stack-pill"><Atom size={12} /> React</span>
                    <span className="stack-pill"><Server size={12} /> Node.js</span>
                    <span className="stack-pill"><Database size={12} /> MongoDB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
