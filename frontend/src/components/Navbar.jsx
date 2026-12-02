import React from "react";
import { Link } from "react-router-dom";
function Navbar({isAdmin, handleLogout}) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Wasif F. Amin Portfolio</div>
      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/Login">Login</Link>
        </li>
        <li>
          {isAdmin && (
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
          )}
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
