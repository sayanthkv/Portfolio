import React from "react";
import { personalInfo, isPlaceholderUrl, formatExternalUrl } from "../data/portfolioData";
import { ArrowUp, Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Footer({ onOpenPlaceholderModal }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  const githubUrl = formatExternalUrl(personalInfo.github);
  const linkedinUrl = formatExternalUrl(personalInfo.linkedin);
  const emailMailto = `mailto:${personalInfo.email}`;

  const isEmailPlaceholder = isPlaceholderUrl(personalInfo.email);
  const isGithubPlaceholder = isPlaceholderUrl(personalInfo.github);
  const isLinkedinPlaceholder = isPlaceholderUrl(personalInfo.linkedin);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Journey", href: "#journey" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <div className="brand-logo footer-logo">
              <div className="monogram-badge">
                <span>{personalInfo.monogram}</span>
              </div>
              <div className="brand-text">
                <span className="brand-name">{personalInfo.name}</span>
                <span className="brand-role">MERN Stack Developer</span>
              </div>
            </div>
            <p className="footer-bio">
              Building responsive frontend interfaces and structured full-stack MERN web applications. Based in Kannur, Kerala.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="footer-links-col">
            <span className="footer-col-title">Navigation</span>
            <ul className="footer-nav-list">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="footer-nav-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social and Top Column */}
          <div className="footer-social-col">
            <span className="footer-col-title">Connect</span>
            <div className="footer-socials-row">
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

            <button
              className="back-to-top-btn"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="credits-text">
            Designed & Engineered with React &amp; Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
