import React from "react";
import { Link } from "react-router-dom";
function Navbar({ isAdmin, handleLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Wasif F. Amin Portfolio</div>
      <ul className="navbar-links">
        <li>
          <Link to="/">Projects</Link>
        </li>
        <li>
          <Link to="https://github.com/wasif-amin" target="_blank">
            GitHub
          </Link>
        </li>
        <li>
          <Link to="/Wasif%20F.%20Amin%20Resume.pdf" target="_blank">
            Resume
          </Link>
        </li>
        {isAdmin ? (
          <li>
            <a
              href="#logout"
              onClick={(e) => {
                e.preventDefault();
                handleLogout();
              }}
            >
              Logout
            </a>
          </li>
        ) : (
          <li></li>
        )}

        <li>
          <a href="mailto:aminwasif96@gmail.com">Contact Me </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
