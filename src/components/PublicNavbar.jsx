import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Zap, Moon, Sun, Menu, X } from "lucide-react";

function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("ch-theme") === "dark"
  );

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    document.documentElement.setAttribute(
      "data-theme",
      newMode ? "dark" : "light"
    );

    localStorage.setItem(
      "ch-theme",
      newMode ? "dark" : "light"
    );
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        <Link to="/" className="navbar-brand">
          <span className="logo-mark">
            <Zap size={16} />
          </span>
          <span>CampusHub</span>
        </Link>

        <div className="navbar-links">
          <NavLink to="/" className="navbar-link">
            Home
          </NavLink>

          <NavLink to="/lost-found" className="navbar-link">
            Lost & Found
          </NavLink>

          <NavLink to="/notices" className="navbar-link">
            Notices
          </NavLink>

          <NavLink to="/events" className="navbar-link">
            Events
          </NavLink>
        </div>

        <div className="navbar-actions">

          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun size={16} color="#FBBF24" />
            ) : (
              <Moon size={16} />
            )}
          </button>

          <div className="navbar-cta">
            <Link to="/login" className="btn btn-outline btn-sm">
              Log in
            </Link>

            <Link to="/login" className="btn btn-primary btn-sm">
              Get Started
            </Link>
          </div>

          <button
            className="navbar-mobile-btn icon-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

        </div>
      </div>

      <div className={`navbar-mobile-menu ${menuOpen ? "open" : ""}`}>

        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/lost-found" onClick={() => setMenuOpen(false)}>
          Lost & Found
        </Link>

        <Link to="/notices" onClick={() => setMenuOpen(false)}>
          Notices
        </Link>

        <Link to="/events" onClick={() => setMenuOpen(false)}>
          Events
        </Link>

        <Link
          to="/login"
          className="btn btn-primary btn-sm"
          style={{ marginTop: "8px", justifyContent: "center" }}
          onClick={() => setMenuOpen(false)}
        >
          Get Started
        </Link>

      </div>
    </nav>
  );
}

export default PublicNavbar;