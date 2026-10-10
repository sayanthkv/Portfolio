import React, { useState } from "react";
import { projectsData } from "../data/portfolioData";
import {
  ExternalLink,
  Sparkles,
  ShoppingBag,
  LayoutDashboard,
  Briefcase,
  CheckCircle2,
  Clock,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Search,
  Filter
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";

export default function Projects({ onOpenPlaceholderModal }) {
  const [filter, setFilter] = useState("all");

  const handleActionClick = (e, project, actionType) => {
    e.preventDefault();
    const isDemo = actionType === "demo";
    const targetUrl = isDemo ? project.liveDemoUrl : project.githubUrl;

    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      return;
    }

    onOpenPlaceholderModal({
      title: `${project.title} (${isDemo ? "Live Demo" : "Source Code"})`,
      message: `The ${isDemo ? "live demo deployment" : "GitHub repository"} for ${project.title} is currently configured as a placeholder. Add your deployed URL or repository link to activate this button.`,
      codeSnippet: `// Open src/data/portfolioData.js and update project '${project.id}':\n${
        isDemo
          ? `liveDemoUrl: "https://${project.id}.vercel.app"`
          : `githubUrl: "https://github.com/your-username/${project.id}"`
      },`,
      fallbackUrl: null
    });
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">Featured Work</div>
          <h2 className="section-title">Projects & Applications</h2>
          <p className="section-subtitle">
            Practical full-stack web applications developed with the MERN stack, featuring responsive user interfaces and backend integrations.
          </p>
        </div>

        {/* Projects Cards List */}
        <div className="projects-grid">
          {projectsData.map((project, index) => {
            return (
              <article key={project.id} className="project-card glass-card">
                {/* Visual Mockup Header Area */}
                <div className="project-mockup-wrapper">
                  {/* Status Badges */}
                  <div className="mockup-header-bar">
                    <span className="project-badge-pill">{project.badge}</span>
                    {project.isInProgress ? (
                      <span className="status-badge-progress">
                        <Clock size={12} />
                        <span>In Progress</span>
                      </span>
                    ) : (
                      <span className="status-badge-complete">
                        <CheckCircle2 size={12} />
                        <span>{project.status}</span>
                      </span>
                    )}
                  </div>

                  {/* Dynamic CSS UI Mockup Scene */}
                  <div className={`project-preview-canvas preview-${project.mockupType}`}>
                    {project.mockupType === "ecommerce" && (
                      <div className="mockup-scene ecommerce-scene">
                        <div className="mockup-browser-bar">
                          <span className="browser-dot" />
                          <span className="browser-dot" />
                          <span className="browser-dot" />
                          <span className="browser-url">fragranzia-store.app</span>
                        </div>
                        <div className="mockup-hero-fragrance">
                          <div className="fragrance-preview-card">
                            <div className="fragrance-bottle-icon">
                              <ShoppingBag size={28} className="text-violet" />
                            </div>
                            <div className="fragrance-details">
                              <span className="mock-brand">PARFUM LUXE</span>
                              <span className="mock-title">Velvet Noir Eau de Parfum</span>
                              <div className="mock-price-row">
                                <span className="mock-price">$120.00</span>
                                <span className="mock-discount">15% OFF</span>
                              </div>
                            </div>
                          </div>
                          <div className="fragrance-mini-card">
                            <span className="mini-tag">In Stock</span>
                            <span className="mini-name">Amber Elixir 50ml</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {project.mockupType === "dashboard" && (
                      <div className="mockup-scene dashboard-scene">
                        <div className="mockup-browser-bar">
                          <span className="browser-dot" />
                          <span className="browser-dot" />
                          <span className="browser-dot" />
                          <span className="browser-url">dashtar.admin/overview</span>
                        </div>
                        <div className="dashboard-grid-preview">
                          <div className="dash-stat-box">
                            <div className="stat-flex">
                              <span className="stat-label">Total Revenue</span>
                              <TrendingUp size={13} className="text-emerald" />
                            </div>
                            <span className="stat-number">$24,850</span>
                          </div>
                          <div className="dash-stat-box">
                            <span className="stat-label">Active Orders</span>
                            <span className="stat-number">142</span>
                          </div>
                          <div className="dash-table-preview">
                            <div className="table-row-mock header">
                              <span>Product</span>
                              <span>Category</span>
                              <span>Status</span>
                            </div>
                            <div className="table-row-mock">
                              <span>Wireless Headset</span>
                              <span>Electronics</span>
                              <span className="badge-pill-success">Delivered</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {project.mockupType === "recruitment" && (
                      <div className="mockup-scene recruitment-scene">
                        <div className="mockup-browser-bar">
                          <span className="browser-dot" />
                          <span className="browser-dot" />
                          <span className="browser-dot" />
                          <span className="browser-url">hirezone.dev/careers</span>
                        </div>
                        <div className="recruitment-grid-preview">
                          <div className="rec-search-bar">
                            <Search size={13} className="text-muted" />
                            <span>Search roles (e.g., MERN Developer, Frontend)...</span>
                          </div>
                          <div className="rec-job-card">
                            <div className="rec-job-top">
                              <div className="job-role-info">
                                <span className="job-title">Full Stack Developer</span>
                                <span className="job-company">TechNova Labs • Remote</span>
                              </div>
                              <span className="rec-type-badge">Full-time</span>
                            </div>
                            <div className="rec-tags">
                              <span>React</span>
                              <span>Node.js</span>
                              <span>MongoDB</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Content & Details */}
                <div className="project-content-body">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {/* Highlights Bullet List */}
                  <div className="project-highlights-box">
                    <span className="highlights-header">Key Architectural Highlights:</span>
                    <ul className="highlights-list">
                      {project.keyHighlights.map((hl, i) => (
                        <li key={i} className="highlight-item">
                          <span className="check-dot" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Stack Tags */}
                  <div className="project-tech-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="project-action-buttons">
                    <button
                      className="btn btn-primary btn-sm flex-1"
                      onClick={(e) => handleActionClick(e, project, "demo")}
                      aria-label={`Live Demo for ${project.title}`}
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={15} />
                    </button>

                    <button
                      className="btn btn-secondary btn-sm flex-1"
                      onClick={(e) => handleActionClick(e, project, "code")}
                      aria-label={`View Code for ${project.title}`}
                    >
                      <GithubIcon size={15} />
                      <span>View Code</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Project Transparency Disclaimer */}
        <div className="projects-footer-info">
          <Sparkles size={16} className="text-violet" />
          <span>
            Project links use labeled placeholders until live deployment and repository URLs are configured in{" "}
            <code>portfolioData.js</code>.
          </span>
        </div>
      </div>
    </section>
  );
}
