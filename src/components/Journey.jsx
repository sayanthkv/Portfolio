import React from "react";
import { developerJourney } from "../data/portfolioData";
import {
  Rocket,
  Server,
  Globe,
  CheckCircle2,
  Briefcase,
  ArrowRight,
  TrendingUp,
  Cpu
} from "lucide-react";

export default function Journey() {
  const iconMap = {
    Rocket,
    Server,
    Globe,
    CheckCircle: CheckCircle2,
    Briefcase
  };

  return (
    <section id="journey" className="section journey-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">Learning Progression</div>
          <h2 className="section-title">Developer Journey & Growth</h2>
          <p className="section-subtitle">
            Transitioning from front-end basics to architecting complete full-stack MERN applications through steady, hands-on practice.
          </p>
        </div>

        {/* Journey Process Grid */}
        <div className="journey-grid">
          {developerJourney.map((item, index) => {
            const Icon = iconMap[item.icon] || Cpu;
            return (
              <div key={item.step} className="journey-step-card glass-card">
                <div className="step-card-top">
                  <span className="step-number-pill">STEP {item.step}</span>
                  <div className="step-icon-box">
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="step-title">{item.title}</h3>
                <p className="step-summary">{item.summary}</p>

                <div className="step-card-bottom-line" />
              </div>
            );
          })}
        </div>

        {/* Growth Philosophy Card */}
        <div className="growth-philosophy-card glass-card">
          <div className="philosophy-icon">
            <TrendingUp size={24} className="text-cyan" />
          </div>
          <div className="philosophy-text">
            <h4 className="philosophy-title">Focus on Practical Competence</h4>
            <p className="philosophy-description">
              Rather than memorizing abstract syntax or chasing buzzwords, my priority is writing clean code, understanding how client and server exchange state, and building software that solves concrete problems reliably.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
