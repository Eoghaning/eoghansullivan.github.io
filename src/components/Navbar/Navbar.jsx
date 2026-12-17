import { useState } from "react";
import ThemeInitializer from "../ThemeToggle/ThemeToggle";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "About", section: "About" },
  { label: "Skills", section: "Skills" },
  { label: "Projects", section: "Projects" },
  { label: "CV", section: "CV" }
];

const scrollTo = (id) => {
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
};

export default function Navbar({ activeSection, scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={"nav" + (scrolled ? " nav--scrolled" : "")}>
      <h2>Eoghan Sullivan Portfolio</h2>
      
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <button
            key={l.label}
            className={`nav-link ${activeSection === l.section.toLowerCase() ? "active" : ""}`}
            onClick={() => { scrollTo(l.section); setMenuOpen(false); }}
          >
            {l.label}
          </button>
        ))}
      </div>
      <a className="nav-cta" href="mailto:eoghansullivan.work@gmail.com">Get in touch</a>
      <ThemeInitializer />
      <button
        className={"hamburger" + (menuOpen ? " open" : "")}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}