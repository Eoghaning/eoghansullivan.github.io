import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(() => {
    const saved = localStorage.getItem('theme');
    const initialLight = saved === null || saved === 'light';
    document.documentElement.classList.toggle('light-mode', initialLight);
    document.body.classList.toggle('light-mode', initialLight);
    return initialLight;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', isLight);
    document.body.classList.toggle('light-mode', isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  return (
    <>
      <button
        className="theme-toggle"
        onClick={() => setIsLight(!isLight)}
        aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
        aria-pressed={isLight}
      >
        {isLight ? "Light" : "Dark"}
      </button>
      <style>{`
        .theme-toggle {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: 7px;
          color: var(--muted);
          cursor: pointer;
          font: 600 12px var(--sans);
          padding: 6px 10px;
          margin-left: 12px;
          flex-shrink: 0;
          transition: background 0.16s, border-color 0.16s, color 0.16s;
          outline: none;
        }
        .theme-toggle:hover {
          color: var(--accent);
          background: var(--accent2);
          border-color: var(--accent);
        }
        .theme-toggle:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
      `}</style>
    </>
  );
}
