// src/pages/Experience.jsx
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import { experienceList } from "../data/dataExperience";
import {
  FaBriefcase,
  FaUsers,
  FaCertificate,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaEye,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";
import "../styles/Experience.css";

function Experience() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedExp, setSelectedExp] = useState(null);

  const categories = ["All", "Work", "Organization", "Certification & Training"];

  const filteredData =
    activeFilter === "All"
      ? experienceList
      : experienceList.filter((item) => item.category === activeFilter);

  const workCount = experienceList.filter((i) => i.category === "Work").length;
  const orgCount = experienceList.filter((i) => i.category === "Organization").length;
  const certCount = experienceList.filter((i) => i.category === "Certification & Training").length;

  return (
    <>
      <Navbar />
      <section className="exp-modern">
        <div className="exp-container">
          {/* Header Halaman */}
          <div className="exp-header">
            <span className="exp-eyebrow">CAREER &amp; CREDENTIALS</span>
            <h1 className="exp-main-title">My Work and Organization Journey</h1>
          
          </div>

          {/* Ringkasan Statistik (Menggantikan Progress Bar Gelap Lama) */}
          <div className="exp-summary-cards">
            <div className="exp-stat-card" onClick={() => setActiveFilter("Work")}>
              <div className="stat-icon blue"><FaBriefcase /></div>
              <div>
                <h3>{workCount} Roles</h3>
                <p>Work &amp; Engineering Experience</p>
              </div>
            </div>

            <div className="exp-stat-card" onClick={() => setActiveFilter("Organization")}>
              <div className="stat-icon teal"><FaUsers /></div>
              <div>
                <h3>{orgCount} Roles</h3>
                <p>Leadership &amp; Organization</p>
              </div>
            </div>

            <div className="exp-stat-card" onClick={() => setActiveFilter("Certification & Training")}>
              <div className="stat-icon amber"><FaCertificate /></div>
              <div>
                <h3>{certCount} Credentials</h3>
                <p>Certifications &amp; Training</p>
              </div>
            </div>
          </div>

          {/* Filter Tabs dengan Kontras Jelas */}
          <div className="exp-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`exp-filter-btn ${activeFilter === cat ? "active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Vertical Timeline */}
          <div className="exp-timeline">
            {filteredData.map((item) => (
              <div className="timeline-row" key={item.id}>
                {/* Titik & Logo Timeline */}
                <div className="timeline-marker">
                  <img src={item.logo} alt={item.organization} />
                </div>

                {/* Kartu Konten Bersih */}
                <div className="timeline-card">
                  <div className="timeline-card-top">
                    <span className={`exp-badge ${item.category.toLowerCase().replace(/[^a-z]/g, "")}`}>
                      {item.category}
                    </span>
                    <span className="exp-period">
                      <FaCalendarAlt /> {item.period}
                    </span>
                  </div>

                  <h2 className="exp-role-title">{item.title}</h2>
                  <div className="exp-org-meta">
                    <strong>{item.organization}</strong>
                    <span>•</span>
                    <span><FaMapMarkerAlt /> {item.location}</span>
                  </div>

                  <ul className="exp-bullet-list">
                    {item.highlights.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>

                  {/* Footer Kartu: Tech Pills & Tombol Detail Experience */}
                  <div className="timeline-card-footer">
                    <div className="exp-mini-tools">
                      {item.tools.slice(0, 4).map((tool, i) => (
                        <span key={i}>{tool}</span>
                      ))}
                    </div>

                    <button
                      className="btn-detail-exp"
                      onClick={() => setSelectedExp(item)}
                    >
                      <FaEye />
                      <span>View Detail Experience</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Detail Experience */}
      {selectedExp && (
        <div className="exp-modal-backdrop" onClick={() => setSelectedExp(null)}>
          <div className="exp-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedExp(null)}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            <div className="modal-header">
              <img src={selectedExp.logo} alt={selectedExp.organization} className="modal-logo" />
              <div>
                <span className="modal-cat-label">{selectedExp.category}</span>
                <h2>{selectedExp.title}</h2>
                <p>{selectedExp.organization} • {selectedExp.period}</p>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h4>Role Overview</h4>
                <p>{selectedExp.summary}</p>
              </div>

              <div className="modal-section">
                <h4>Key Responsibilities &amp; Governance Impact</h4>
                <ul className="modal-list">
                  {selectedExp.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>

              {selectedExp.deliverables && (
                <div className="modal-section">
                  <h4>Key Deliverables &amp; Outputs</h4>
                  <div className="deliverables-grid">
                    {selectedExp.deliverables.map((del, idx) => (
                      <div className="deliverable-item" key={idx}>
                        <FaCheckCircle />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedExp.documentationImg && (
                <div className="modal-section">
                  <h4>System &amp; Work Documentation</h4>
                  <div className="modal-doc-image">
                    <img src={selectedExp.documentationImg} alt={selectedExp.title} />
                  </div>
                </div>
              )}

              <div className="modal-section">
                <h4>Technologies &amp; Competencies</h4>
                <div className="modal-tools-wrap">
                  {selectedExp.tools.map((t, idx) => (
                    <span key={idx}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </>
  );
}

export default Experience;