import { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./pages/About/About";
import Skills from "./pages/Skills/Skills";
import Projects from "./pages/Projects/Projects";
import CV from "./pages/CV/CV";
import "./App.css";
import "./profile-reference.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "skills", "projects", "cv"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom > 120) {
          setActiveSection(id);
          break;
        }
      }
      const footer = document.querySelector(".site-footer");
      const footerIsVisible = footer && footer.getBoundingClientRect().top < window.innerHeight;
      setShowBackToTop(window.scrollY > 400 && !footerIsVisible);
      setNavbarScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-slide-in').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="site">
      <a href="#about" className="skip-link">Skip to content</a>
      <Navbar activeSection={activeSection} scrolled={navbarScrolled} />
      <About />
      <Skills />
      <Projects />
      <CV />
      <footer className="site-footer" aria-labelledby="contact-title">
        <div className="footer-main">
          <div className="footer-intro">
            <span className="section-kicker">Contact</span>
            <h2 id="contact-title">Get in touch</h2>
            <p>
              I’m open to software engineering opportunities and collaborative
              projects. Feel free to reach out.
            </p>
          </div>
          <div className="footer-links" aria-label="Contact details">
            <a href="https://www.linkedin.com/in/eoghanksullivan" target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span>
              <strong>linkedin.com/in/eoghanksullivan</strong>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/Eoghaning" target="_blank" rel="noopener noreferrer">
              <span>GitHub</span>
              <strong>github.com/Eoghaning</strong>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="https://gitlab.computing.dcu.ie/sullive4" target="_blank" rel="noopener noreferrer">
              <span>GitLab</span>
              <strong>gitlab.computing.dcu.ie/sullive4</strong>
              <span aria-hidden="true">↗</span>
            </a>
            <div className="footer-location">
              <span>Based in</span>
              <strong>Dublin, Ireland</strong>
              <span aria-hidden="true">•</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Eoghan Sullivan</span>
          <a href="#about">Back to top ↑</a>
        </div>
      </footer>
      <button
        className={"back-to-top" + (showBackToTop ? " visible" : "")}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        &#8593;
      </button>
    </div>
  );
}