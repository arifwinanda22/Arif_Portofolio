// src/components/Header.jsx
import "../styles/Header.css";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { HashLink } from "react-router-hash-link";
import profilePic from "../assets/PP3.jpeg";
import sanditelImg from "../assets/Sanditel.png";

function Header() {
  return (
    <header id="home" className="hero-modern">
      <div className="hero-bg-grid"></div>
      <div className="hero-container">
        {/* Sisi Kiri: Perkenalan & CTA */}
        <div className="hero-left">
          <div className="hero-badge">
            <span>IT DEVELOPER ENTHUSIAST</span>
          </div>

          <h1 className="hero-title">
  Hello, I&apos;m <br />
  <span className="highlight-text">Arif Winanda Lubis</span>
  <span className="hero-tagline">
   Innovate to  Building scalable &amp; secure digital solutions.
  </span>
</h1>

          <p className="hero-subtitle">
            Information Technology Fresh Graduate from Telkom University specializing in Software Development and Backend Architecture, Internet of Things (IoT), Data Analytics, and Risk Management Security. Passionate about creating innovative solutions that drive efficiency and enhance user experiences.
          </p>

          <div className="hero-actions">
            <HashLink to="/#portfolio" className="btn-primary">
              Explore Projects
            </HashLink>
            <HashLink to="/#about" className="btn-secondary">
              About Me
            </HashLink>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/arifwinanda22" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/arif-winanda-lubis-190b0527" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://www.instagram.com/ariflubis._/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Sisi Kanan: Visual Profil & Showcase Mockup */}
        <div className="hero-right">
          <div className="profile-showcase-card">
            <img src={profilePic} alt="Arif Winanda Lubis" className="main-profile-photo" />

            {/* Floating Card 1: Pengalaman Sekda Jabar */}
            <div className="floating-badge-card top-left">
              <span className="badge-dot"></span>
              <div>
                <strong>Ex-IT Developer Intern</strong>
                <p>Diskominfo Provinsi Jawa Barat</p>
              </div>
            </div>

            {/* Floating Card 2: Mini Preview Project */}
            <div className="floating-project-preview bottom-right">
              <img src={sanditelImg} alt="Project Preview" />
              <div className="preview-info">
                <span>Featured System</span>
                <strong>Enterprise Asset &amp; Report</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;