import React, { useState, useEffect } from "react";
import { personalInfo } from "../data/portfolioData";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Journey", href: "#journey" },
    { name: "Contact", href: "#contact" }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="container nav-container">
        {/* Brand Monogram */}
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => handleLinkClick(e, "#home")}
          aria-label="Sayanth KV Home"
        >
          <div className="monogram-badge">
            <span>{personalInfo.monogram}</span>
          </div>
          <div className="brand-text">
            <span className="brand-name">{personalInfo.name}</span>
            <span className="brand-role">MERN Developer</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={link.name} className="nav-item">
                  <a
                    href={link.href}
                    className={`nav-link ${isActive ? "active" : ""}`}
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.name}
                    {isActive && <span className="active-dot" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="nav-actions">
          <a
            href="#contact"
            className="btn btn-primary btn-sm nav-cta-btn"
            onClick={(e) => handleLinkClick(e, "#contact")}
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={15} />
          </a>

          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-nav-inner">
          <div className="mobile-drawer-header">
            <div className="monogram-badge-sm">
              <span>{personalInfo.monogram}</span>
            </div>
            <span className="mobile-drawer-title">{personalInfo.name}</span>
          </div>

          <ul className="mobile-nav-list">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`mobile-nav-link ${isActive ? "active" : ""}`}
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    <span>{link.name}</span>
                    {isActive ? (
                      <span className="mobile-active-pill">Current</span>
                    ) : (
                      <ArrowUpRight size={16} className="text-muted" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mobile-drawer-footer">
            <a
              href="#contact"
              className="btn btn-primary w-full"
              onClick={(e) => handleLinkClick(e, "#contact")}
            >
              <span>Let's Talk</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
