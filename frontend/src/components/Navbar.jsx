import React from "react";
import { Link } from "react-router-dom";
function Navbar({ isAdmin, handleLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Wasif F. Amin Portfolio</div>
      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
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
          <li>
            <Link to="/Login">Wasif's Login</Link>
          </li>
        )}

        <li>
          <a href="mailto:aminwasif96@gmail.com">Contact Me </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
