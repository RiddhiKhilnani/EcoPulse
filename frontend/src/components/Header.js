import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="app-header">
      {/* changed: h1 wrapped in Link to act like a button */}
      <Link to="/landing" className="header-button">
        <h1>🌿 Eco Pulse</h1>
      </Link>

      {/* Hamburger icon */}
      <div className="hamburger" onClick={toggleMenu}>
        <div className={isOpen ? "bar rotate1" : "bar"}></div>
        <div className={isOpen ? "bar fade" : "bar"}></div>
        <div className={isOpen ? "bar rotate2" : "bar"}></div>
      </div>

      {/* Dropdown navigation menu */}
      <nav className={isOpen ? "nav-menu open" : "nav-menu"}>
        <Link
          to="/addevent"
          className={location.pathname === "/addevent" || location.pathname === "/" ? "active" : ""}
          onClick={() => setIsOpen(false)}
        >
          Add Event
        </Link>
        <Link
          to="/currentactivities"
          className={location.pathname === "/currentactivities" ? "active" : ""}
          onClick={() => setIsOpen(false)}
        >
          Current Activities
        </Link>
      </nav>
    </header>
  );
}

export default Header;
