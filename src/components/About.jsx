// src/components/About.jsx
import "../styles/About.css";
import { FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaPhp, FaLaravel, FaJava, FaDatabase, FaPython, FaFileExcel, FaFileWord, FaFilePowerpoint, FaArrowRight } from "react-icons/fa";
import { SiFlutter, SiNextdotjs } from "react-icons/si";
import profileCirclePic from "../assets/Candid-Photo.jpeg";
import cvFile from "../assets/CV ATS Arif Winanda Lubis.pdf";

function About() {
  return (
    <section id="about" className="about-modern">
      <div className="about-container">
        {/* Bagian Atas: Layout 2 Kolom seperti Referensi */}
        <div className="about-top-grid">
          {/* Kolom Kiri: Foto Lingkaran & Floating Skill Tags */}
          <div className="about-visual-col">
            <div className="about-circle-bg">
              <img src={profileCirclePic} alt="Arif Winanda Lubis" className="about-circle-img" />
            </div>

            <div className="skill-pill-cluster">
              <span className="pill-tag accent-blue">Backend Enthusiast</span>
              <span className="pill-tag accent-dark">RBAC &amp; Data Security</span>
              <span className="pill-tag accent-green">Full-Stack Web</span>
              <span className="pill-tag accent-dark">IoT &amp; AI Systems</span>
              <span className="pill-tag accent-blue">IT Risk Management</span>
            </div>
          </div>

          
          <div className="about-content-col">
            <div className="about-eyebrow">
              
              <span>About Me</span>
            </div>

            <h2 className="about-heading">
              Who is <span className="name-accent">Arif Winanda Lubis?</span>
            </h2>

            <p className="about-description">
              An Information Technology fresh graduate from Telkom University specializing in full-stack software development, IoT system integration, and enterprise-grade data engineering. Experienced in architecting secure government and B2B platforms reinforced by Role-Based Access Control (RBAC), digital governance, and automated risk mitigation controls.
            </p>

            {/* 3 Highlight Statistik */}
            <div className="about-stats-row">
              <div className="stat-item">
                <h3>8+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3>3.39</h3>
                <p>GPA Telkom University</p>
              </div>
              <div className="stat-item">
                <h3>1-2 Yrs</h3>
                <p>Hands-on Experience</p>
              </div>
            </div>

            {/* Tombol Download CV & Signature */}
            <div className="about-cta-row">
              <a href={cvFile} download="CV ATS Arif Winanda Lubiss.pdf" className="about-cv-pill">
                <span className="cv-text">Download CV</span>
                <span className="cv-icon"><FaArrowRight /></span>
              </a>
              <span className="about-signature">Arif Winanda</span>
            </div>
          </div>
        </div>

        {/* Bagian Bawah: Hard Skills & Soft Skills (Kontras Tinggi) */}
        <div className="skills-showcase-grid">
          <div className="skill-card-box">
            <h3 className="skill-box-title">Hard Skills</h3>
            <div className="hard-skills-icons">
              <div className="icon-item"><FaHtml5 color="#e34f26" /><span>HTML5</span></div>
              <div className="icon-item"><FaCss3Alt color="#1572b6" /><span>CSS3</span></div>
              <div className="icon-item"><FaJs color="#eab308" /><span>JavaScript</span></div>
              <div className="icon-item"><SiNextdotjs color="#06b6d4" /><span>Next.js</span></div>
              <div className="icon-item"><FaNodeJs color="#339933" /><span>Node.js</span></div>
              <div className="icon-item"><FaPhp color="#4f5d95" /><span>PHP</span></div>
              <div className="icon-item"><FaLaravel color="#ff2d20" /><span>Laravel</span></div>
              <div className="icon-item"><FaJava color="#ea580c" /><span>Java</span></div>
              <div className="icon-item"><FaPython color="#3776ab" /><span>Python</span></div>
              <div className="icon-item"><SiFlutter color="#0284c7" /><span>Flutter</span></div>
              <div className="icon-item"><FaDatabase color="#0f172a" /><span>SQL</span></div>
              <div className="icon-item"><FaFileExcel color="#16a34a" /><span>Excel</span></div>
              <div className="icon-item"><FaFileWord color="#2563eb" /><span>Word</span></div>
              <div className="icon-item"><FaFilePowerpoint color="#dc2626" /><span>PowerPoint</span></div>
            </div>
          </div>

          <div className="skill-card-box">
            <h3 className="skill-box-title">Soft Skills</h3>
            <div className="soft-skills-pills">
              <span>Teamwork &amp; Collaboration</span>
              <span>Problem Solving</span>
              <span>Critical Thinking</span>
              <span>Communication</span>
              <span>Attention to Detail</span>
              <span>Creativity &amp; Innovation</span>
              <span>Responsibility</span>
              <span>Time Management</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;