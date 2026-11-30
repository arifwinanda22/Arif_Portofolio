// src/components/Portofolio.jsx
import { portfolioList } from "../data/dataPortfolio";
import { Link } from "react-router-dom";
import { FaBuilding, FaCalendarAlt, FaLayerGroup, FaExternalLinkAlt } from "react-icons/fa";
import "../styles/Portofolio.css";

function Portofolio() {
  return (
    <section id="portfolio" className="projects-modern">
      <div className="projects-container">
        <div className="projects-header">
          <h2 className="projects-heading">Featured Projects</h2>
          <p className="projects-subheading">
            Selected enterprise systems, full-stack platforms, and intelligent hardware solutions engineered with security and scalability in mind.
          </p>
        </div>

        <div className="projects-grid">
          {portfolioList.map((item) => (
            <Link to={`/portfolio/${item.id}`} className="project-card" key={item.id}>
              <div className="project-card-media">
                <img src={item.thumbnail} alt={item.title} />

                <div className="media-top-left">
                  <span className="badge-status">{item.status}</span>
                </div>

                <div className="media-top-right">
                  <span className="badge-category">{item.category}</span>
                </div>

                <div className="media-bottom-left">
                  <span className="badge-tech">{item.techBadge}</span>
                </div>

                <div className="media-bottom-right">
                  <span className="action-circle-btn" title="View Project Details">
                    <FaExternalLinkAlt />
                  </span>
                </div>
              </div>

              <div className="project-card-body">
                <div className="project-client">
                  <FaBuilding className="meta-icon" />
                  <span>{item.client}</span>
                </div>

                <h3 className="project-title">{item.title}</h3>

                <div className="project-meta-row">
                  <span className="meta-item">
                    <FaLayerGroup className="meta-icon" />
                    {item.role}
                  </span>
                  <span className="meta-item">
                    <FaCalendarAlt className="meta-icon" />
                    {item.year}
                  </span>
                </div>

                <div className="project-card-footer">
                  <span className="tech-summary">{item.skill}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portofolio;