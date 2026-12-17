import { useState, useEffect } from "react";

export default function ThemeInitializer() {
  const [isLight] = useState(() => {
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

  return null;
}
