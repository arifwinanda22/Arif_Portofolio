// src/pages/DetailPortfolio.jsx
import { useParams, Link } from "react-router-dom";
import { portfolioList } from "../data/dataPortfolio";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaGithub,
  FaBuilding,
  FaUserTie,
  FaCalendarAlt,
  FaLayerGroup,
} from "react-icons/fa";
import "../styles/DetailPortfolio.css";

function DetailPortfolio() {
  const { id } = useParams();
  const data = portfolioList.find((item) => item.id === id);

  if (!data) {
    return (
      <>
        <Navbar />
        <div className="detail-not-found">
          <h2>Project Not Found</h2>
          <Link to="/#portfolio" className="btn-back-home">
            <FaArrowLeft /> Back to Projects
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  // Memecah string skill menjadi array badge individual
  const techList = data.skill
    ? data.skill.split(",").map((tech) => tech.trim()).filter(Boolean)
    : [];

  // Mengumpulkan gambar detail tambahan jika tersedia
  const extraImages = [data.detailImage2, data.detailImage3].filter(Boolean);

  return (
    <>
      <Navbar />
      <section className="detail-modern">
        <div className="detail-container">
          {/* Tombol Kembali */}
          <div className="detail-breadcrumb">
            <Link to="/#portfolio" className="back-link">
              <FaArrowLeft />
              <span>Back to Featured Projects</span>
            </Link>
          </div>

          {/* Header Studi Kasus */}
          <header className="detail-header">
            <div className="detail-badges">
              {data.status && <span className="detail-badge-status">{data.status}</span>}
              {data.category && <span className="detail-badge-cat">{data.category}</span>}
            </div>

            <h1 className="detail-title">{data.title}</h1>

            <div className="detail-quick-meta">
              <span>
                <FaBuilding /> {data.client || "Enterprise & Academic Project"}
              </span>
              <span className="meta-dot">•</span>
              <span>
                <FaUserTie /> {data.role || "Software Developer"}
              </span>
              <span className="meta-dot">•</span>
              <span>
                <FaCalendarAlt /> {data.year || "2025 – 2026"}
              </span>
            </div>
          </header>

          {/* Showcase Gambar Utama dalam Bingkai Modern */}
          <div className="detail-showcase-wrapper">
            <div className="browser-mockup-bar">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="mockup-url">
                {data.demoLink || data.gitLink || "project-preview.local"}
              </span>
            </div>
            <div className="detail-main-image">
              <img src={data.detailImage} alt={data.title} />
            </div>
          </div>

          {/* Grid 2 Kolom: Penjelasan Kiri & Sidebar Spesifikasi Kanan */}
          <div className="detail-content-grid">
            {/* Kolom Kiri: Deskripsi & Galeri Tambahan */}
            <div className="detail-narrative-col">
              <div className="narrative-card">
                <div className="section-label">
                  <span className="label-line"></span>
                  <span>Project Overview &amp; Architecture</span>
                </div>
                <h2 className="narrative-heading">About This Solution</h2>
                <p className="narrative-text">{data.Description}</p>
              </div>

              {/* Galeri Tambahan (Otomatis muncul jika ada detailImage2 / detailImage3) */}
              {extraImages.length > 0 && (
                <div className="extra-gallery-section">
                  <h3 className="gallery-heading">Additional Interface &amp; System Views</h3>
                  <div className="extra-gallery-grid">
                    {extraImages.map((imgSrc, index) => (
                      <div className="extra-image-card" key={index}>
                        <img src={imgSrc} alt={`${data.title} view ${index + 2}`} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Kolom Kanan: Sidebar Metadata, Tech Stack & Tautan */}
            <aside className="detail-sidebar-col">
              <div className="sidebar-card">
                <h3 className="sidebar-title">Project Specifications</h3>

                <div className="spec-list">
                  <div className="spec-item">
                    <span className="spec-label">Client / Context</span>
                    <strong className="spec-value">{data.client || "Enterprise Project"}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">My Role</span>
                    <strong className="spec-value">{data.role || "Developer"}</strong>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Timeline</span>
                    <strong className="spec-value">{data.year || "2025 – 2026"}</strong>
                  </div>
                </div>

                {/* Tech Stack sebagai Pil Elegan */}
                <div className="sidebar-tech-block">
                  <span className="spec-label">
                    <FaLayerGroup /> Technologies Used
                  </span>
                  <div className="tech-pill-list">
                    {techList.map((tech, idx) => (
                      <span className="tech-pill" key={idx}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tombol Aksi */}
                <div className="sidebar-actions">
                  {data.demoLink && (
                    <a
                      href={data.demoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-live-demo"
                    >
                      <FaExternalLinkAlt />
                      <span>Visit Live Project</span>
                    </a>
                  )}
                  {data.gitLink && (
                    <a
                      href={data.gitLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-source-code"
                    >
                      <FaGithub />
                      <span>View Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default DetailPortfolio;