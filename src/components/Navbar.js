import React, { useState, useEffect } from "react";
export const cv =
  "https://drive.google.com/file/d/1F2BC1raR2sM8Yn3sv9hpWoB-mWloePbi/view?usp=sharing";
const palettes = {
  midnight: "#72efda",
  porcelain: "#548aff",
  copper: "#ffae71",
  iris: "#ae87ff",
};
const key = "ib-portfolio-color-v1";
function readTheme() {
  try {
    return localStorage.getItem(key) || "midnight";
  } catch {
    return "midnight";
  }
}
export function Mark() {
  return (
    <svg
      aria-hidden="true"
      width="36"
      height="36"
      viewBox="0 0 40 40"
      stroke="currentColor"
      fill="none"
      strokeWidth="2.4"
    >
      <path d="M20 2 36 11 36 29 20 38 4 29V11ZM4 11 20 20 36 11M20 20V38M12 7 28 16V25L20 30" />
    </svg>
  );
}
export default function Navbar() {
  const [theme, choose] = useState(readTheme);
  const [open, toggle] = useState(false);
  useEffect(() => {
    const sync = () => choose(readTheme());
    const close = (e) => {
      if (e.key === "Escape" || !e.target.closest?.(".mast")) toggle(false);
    };
    window.addEventListener("storage", sync);
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("storage", sync);
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--paper")
        .trim();
    document
      .getElementById("viewer")
      ?.contentWindow?.applyTheme?.(theme, false);
  }, [theme]);
  return (
    <header className="mast">
      <div className="bound">
        <a className="identity" href="/#about" onClick={() => toggle(false)}>
          <Mark />
          Ibrahim Bin Yasir
        </a>
        <nav
          id="primary"
          className={open ? "showNav" : ""}
          onClick={() => toggle(false)}
        >
          <a href="/#projects">3D Lab</a>
          <a href="/#skills">Expertise</a>
          <a href="/#testimonials">Testimonials</a>
          <a href="/#contact">Contact</a>
        </nav>
        <div className="colors" role="group" aria-label="Color theme">
          {Object.entries(palettes).map(([name, color]) => (
            <button
              key={name}
              aria-pressed={theme === name}
              title={name[0].toUpperCase() + name.slice(1)}
              aria-label={name + " theme"}
              style={{ "--sample": color }}
              onClick={() => {
                choose(name);
                try {
                  localStorage.setItem(key, name);
                } catch {}
              }}
            />
          ))}
        </div>
        <a className="resume" href={cv} target="_blank" rel="noreferrer">
          CV ↗
        </a>
        <button
          className="menuBtn"
          aria-expanded={open}
          aria-controls="primary"
          aria-label="Navigation"
          onClick={() => toggle(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
