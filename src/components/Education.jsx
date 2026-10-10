import React from "react";
import { educationTimeline } from "../data/portfolioData";
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2, BookOpen } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">Academic & Training Background</div>
          <h2 className="section-title">Education & Professional Training</h2>
          <p className="section-subtitle">
            Formal undergraduate education in computer applications combined with intensive full-stack MERN engineering training.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="timeline-container">
          <div className="timeline-track-line" />

          {educationTimeline.map((item, index) => {
            const isEducation = item.type === "education";
            return (
              <div key={index} className="timeline-item">
                {/* Node Icon on Timeline */}
                <div className={`timeline-node ${isEducation ? "node-academic" : "node-training"}`}>
                  {isEducation ? <GraduationCap size={20} /> : <BookOpen size={20} />}
                </div>

                {/* Timeline Content Card */}
                <div className="timeline-card glass-card">
                  <div className="timeline-card-header">
                    <div className="badge-row">
                      <span className="type-badge">
                        {isEducation ? "Formal University Education" : "Professional Intensive Training"}
                      </span>
                      <span className="timeline-status-badge">
                        <CheckCircle2 size={12} />
                        <span>{item.status}</span>
                      </span>
                    </div>

                    <div className="period-badge">
                      <Calendar size={13} />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <h3 className="timeline-item-title">{item.title}</h3>
                  <div className="institution-row">
                    <span className="institution-name">{item.institution}</span>
                  </div>

                  <p className="timeline-summary">{item.summary}</p>

                  {/* Highlights or Technologies */}
                  {item.focusAreas && (
                    <div className="timeline-pills-section">
                      <span className="pills-header">Key Academic Focus:</span>
                      <div className="timeline-pills-list">
                        {item.focusAreas.map((area, i) => (
                          <span key={i} className="timeline-pill">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.technologiesCovered && (
                    <div className="timeline-pills-section">
                      <span className="pills-header">Technologies Covered During Coursework:</span>
                      <div className="timeline-pills-list">
                        {item.technologiesCovered.map((tech, i) => (
                          <span key={i} className="timeline-pill highlight-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Timeline Honesty Note */}
        <div className="education-note-box">
          <span className="note-indicator" />
          <span>
            Timeline reflects authentic enrolled programs. No speculative certifications, fabricated honors, or unverified grades.
          </span>
        </div>
      </div>
    </section>
  );
}
