import React, { useState } from "react";
import { Link } from "react-router-dom";
function Navbar({ isAdmin, handleLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-logo">Wasif F. Amin Portfolio</div>
      <button
        type="button"
        className="navbar-toggler"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰ Menu
      </button>

      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link to="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </Link>
        </li>
        <li>
          <a
            href="https://github.com/wasif-amin"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </li>
        <li>
          <Link
            to="/Wasif%20F.%20Amin%20Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </Link>
        </li>
        {isAdmin && (
          <li>
            <a
              href="#logout"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                handleLogout();
              }}
            >
              Logout
            </a>
          </li>
        )}
        <li>
          <Link to="/about">About Me</Link>
        </li>
        <li>
          <a href="mailto:aminwasif96@gmail.com">Contact Me </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
