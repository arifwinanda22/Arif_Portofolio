// src/components/footer.jsx
import "../styles/Footer.css";
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-modern">
      <div className="footer-container">
        {/* Bagian Atas: Grid 3 Kolom */}
        <div className="footer-top-grid">
          {/* Kolom 1: Identitas & Ringkasan Singkat */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              Arif Winanda Lubis Portfolio
            </Link>
            <p className="footer-tagline">
              Architecting secure, scalable, and governance-driven digital solutions across Full-Stack Web, Data Engineering, and IoT Intelligent Systems.
            </p>
            <div className="footer-location">
              <FaMapMarkerAlt />
              <span>Bekasi &amp; Bandung, West Java, Indonesia</span>
            </div>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-nav-list">
              <li><HashLink to="/#home">Home</HashLink></li>
              <li><HashLink to="/#about">About Me</HashLink></li>
              <li><HashLink to="/#portfolio">Featured Projects</HashLink></li>
              <li><Link to="/experience">Work Experience</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Kontak & Ajakan Kolaborasi */}
          <div className="footer-contact-col">
            <h4 className="footer-heading">Get in Touch</h4>
            <p className="footer-contact-desc">
              Open for IT Developer, Backend Engineering, Data, and Officer Development Program (ODP) opportunities.
            </p>
            <a href="mailto:Arifwinanda3340@gmail.com" className="footer-email-btn">
              <FaEnvelope />
              <span>Arifwinanda3340@gmail.com</span>
            </a>

            <div className="footer-socials">
              <a href="https://github.com/arifwinanda22" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href= "https://www.linkedin.com/in/arif-winanda-lubis-190b05270" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="https://www.instagram.com/ariflubis._/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Bagian Bawah: Hak Cipta & Tombol Kembali ke Atas */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} <strong>Arif Winanda Lubis</strong>. All rights reserved.
          </p>

          <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top">
            <span>Back to Top</span>
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;