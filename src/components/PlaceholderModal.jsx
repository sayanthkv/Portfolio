import React from "react";
import { X, ExternalLink, FileCode, CheckCircle2 } from "lucide-react";

export default function PlaceholderModal({ isOpen, onClose, data }) {
  if (!isOpen || !data) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon-badge">
            <FileCode size={22} className="text-indigo" />
          </div>
          <div>
            <span className="modal-category">Configuration Guide</span>
            <h3 id="modal-title" className="modal-title">{data.title || "Placeholder Resource"}</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-message">
            {data.message ||
              "This project link is currently a labeled placeholder in compliance with Sayanth's authentic portfolio requirements."}
          </p>

          <div className="modal-code-hint">
            <div className="code-hint-header">
              <span>HOW TO UPDATE THIS URL</span>
              <span className="file-badge">src/data/portfolioData.js</span>
            </div>
            <pre className="code-preview">
              <code>{data.codeSnippet || `// Replace in src/data/portfolioData.js:\nliveDemoUrl: "https://your-live-deployment.com",\ngithubUrl: "https://github.com/your-username/repo"`}</code>
            </pre>
          </div>

          <div className="modal-meta-box">
            <CheckCircle2 size={16} className="text-emerald" />
            <span>All buttons and links automatically become active once real URLs are provided in the data configuration.</span>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Got It
          </button>
          {data.fallbackUrl && (
            <a
              href={data.fallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              onClick={onClose}
            >
              <span>Visit External Reference</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
