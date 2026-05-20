import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { brand, navLinks } from "../data";

export default function Navbar({ onPreBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="main-navbar">
        <div className="container">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <img src={brand.logo} alt={brand.name} className="navbar-logo" style={{ mixBlendMode: "lighten" }} />
          </Link>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="navbar-cta">
            <Link to="/contact" className="btn btn-outline" id="cta-dealership">
              Apply Dealership
            </Link>
            <button className="btn btn-primary" onClick={onPreBook} id="cta-prebook">
              Pre-book Interest
            </button>
          </div>

          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div className={`mobile-nav${menuOpen ? " open" : ""}`}>
        {navLinks.map((link) => (
          <NavLink key={link.path} to={link.path} onClick={closeMenu}>
            {link.label}
          </NavLink>
        ))}
        <Link to="/contact" className="btn btn-outline" onClick={closeMenu}>
          Apply Dealership
        </Link>
        <button
          className="btn btn-primary"
          onClick={() => { onPreBook(); closeMenu(); }}
        >
          Pre-book Interest
        </button>
      </div>
    </>
  );
}
