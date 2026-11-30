// src/components/Navbar.jsx
import { useState } from "react";
import "../styles/Navbar.css";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";
import cvFile from "../assets/CV ATS Arif Winanda Lubis.pdf";

function Navbar() {
  const [statusTampil, setStatusTampil] = useState("");

  function tampilMenu() {
    setStatusTampil(statusTampil === "" ? "tampil" : "");
  }

  return (
    <nav className="floating-navbar-wrapper">
      <div className="floating-navbar">
        <div className="logo">
          <Link to="/">ARIF&apos;S PORTFOLIO</Link>
        </div>

        <button className="menu-toggle" onClick={tampilMenu}>
          {statusTampil === "" ? <FaBars /> : <IoMdClose />}
        </button>

        <div className={`menu ${statusTampil}`} onClick={tampilMenu}>
          <ul>
            <li><HashLink to="/#home">Home</HashLink></li>
            <li><HashLink to="/#about">About</HashLink></li>
            <li><HashLink to="/#portfolio">Projects</HashLink></li>
            <li><Link to="/experience">Experience</Link></li>
          </ul>
        </div>

        <a href={cvFile} download="CV ATS Arif Winanda Lubis.pdf" className="nav-cta-btn">
          Download CV
        </a>
      </div>
    </nav>
  );
}

export default Navbar;