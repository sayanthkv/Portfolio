import React from "react";
import { personalInfo } from "../data/portfolioData";
import {
  Layers,
  Layout,
  Network,
  GraduationCap,
  MapPin,
  Building2,
  Target,
  ArrowRight
} from "lucide-react";

export default function About() {
  const highlightIcons = {
    fullstack: Layers,
    responsive: Layout,
    apis: Network
  };

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">About Me</div>
          <h2 className="section-title">Background & Development Focus</h2>
          <p className="section-subtitle">
            A developer focused on continuous learning, building practical web applications, and writing clean, maintainable code.
          </p>
        </div>

        <div className="about-grid">
          {/* Main Story & Profile Information */}
          <div className="about-narrative-card glass-card">
            <div className="about-header-meta">
              <span className="about-lead-label">Professional Overview</span>
              <div className="location-pill">
                <MapPin size={13} />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            <p className="about-paragraph primary-text">
              {personalInfo.aboutDescription}
            </p>

            <div className="career-goal-box">
              <div className="goal-icon-badge">
                <Target size={18} />
              </div>
              <div className="goal-content">
                <span className="goal-heading">Core Professional Goal</span>
                <p className="goal-text">{personalInfo.goal}</p>
              </div>
            </div>

            {/* Quick Facts List */}
            <div className="quick-facts-row">
              <div className="fact-item">
                <div className="fact-icon"><GraduationCap size={16} /></div>
                <div>
                  <span className="fact-label">Academic Path</span>
                  <p className="fact-value">BCA, Yenepoya University (2023–2026)</p>
                </div>
              </div>

              <div className="fact-item">
                <div className="fact-icon"><Building2 size={16} /></div>
                <div>
                  <span className="fact-label">Training Center</span>
                  <p className="fact-value">{personalInfo.trainingInstitute}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Three Key Technical Highlight Cards */}
          <div className="highlights-column">
            {personalInfo.aboutHighlights.map((item) => {
              const IconComp = highlightIcons[item.id] || Layers;
              return (
                <div key={item.id} className="highlight-card glass-card">
                  <div className="highlight-icon-wrapper">
                    <IconComp size={22} />
                  </div>
                  <div className="highlight-body">
                    <h3 className="highlight-title">{item.title}</h3>
                    <p className="highlight-desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
