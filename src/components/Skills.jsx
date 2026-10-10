import React, { useState } from "react";
import { skillsData } from "../data/portfolioData";
import TechIcon from "./TechIcon";
import { Layout, Server, Database, Wrench } from "lucide-react";

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const categories = [
    { id: "all", label: "All Technologies", icon: null },
    { id: "frontend", label: "Frontend", icon: Layout },
    { id: "backend", label: "Backend", icon: Server },
    { id: "database", label: "Database", icon: Database },
    { id: "toolsAndDesign", label: "Tools & Design", icon: Wrench }
  ];

  const categoryConfigs = [
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Building responsive, modern, and accessible client-side interfaces with modular components.",
      skills: skillsData.frontend,
      accentClass: "accent-frontend",
      icon: Layout
    },
    {
      id: "backend",
      title: "Backend & Server Architecture",
      description: "Developing RESTful APIs, routing workflows, and handling business logic with Node.js and Express.",
      skills: skillsData.backend,
      accentClass: "accent-backend",
      icon: Server
    },
    {
      id: "database",
      title: "Database & Data Modeling",
      description: "Structuring document schemas, performing CRUD operations, and managing collections with MongoDB & Mongoose.",
      skills: skillsData.database,
      accentClass: "accent-database",
      icon: Database
    },
    {
      id: "toolsAndDesign",
      title: "Tools & Design Systems",
      description: "Collaborating with Git version control, implementing Figma designs, and optimizing developer workflows.",
      skills: skillsData.toolsAndDesign,
      accentClass: "accent-tools",
      icon: Wrench
    }
  ];

  const filteredCategories = activeTab === "all"
    ? categoryConfigs
    : categoryConfigs.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">Technical Competencies</div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Core technologies and tools practiced through structured MERN training and hands-on application development.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-filter-row" role="tablist" aria-label="Skills Category Filter">
          {categories.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                className={`filter-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {Icon && <Icon size={15} />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <div className="skills-categories-grid">
          {filteredCategories.map((cat) => {
            const CategoryIcon = cat.icon;
            return (
              <div key={cat.id} className="skills-category-card glass-card">
                {/* Header */}
                <div className="category-card-header">
                  <div className={`category-icon-box ${cat.accentClass}`}>
                    <CategoryIcon size={20} />
                  </div>
                  <div>
                    <h3 className="category-title">{cat.title}</h3>
                    <p className="category-desc">{cat.description}</p>
                  </div>
                </div>

                {/* Skills Badges Grid */}
                <div className="skills-pills-container">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="skill-pill-item" title={`${skill.name} - ${skill.category}`}>
                      <div className="skill-pill-icon">
                        <TechIcon name={skill.icon} size={16} />
                      </div>
                      <div className="skill-pill-text">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-cat-tag">{skill.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on Authenticity */}
        <div className="skills-honesty-note">
          <span className="note-dot" />
          <span>Skills reflect active practice and hands-on coursework. No inflated proficiency ratings or fabricated percentages.</span>
        </div>
      </div>
    </section>
  );
}
