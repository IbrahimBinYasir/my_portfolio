import React from "react";
import { cv } from "./Navbar";
export default function About() {
  return (
    <section className="intro bound" id="about">
      <div className="biog">
        <div className="overline">Medical devices &amp; robotics</div>
        <h1>
          Ibrahim Bin Yasir<span>.</span>
        </h1>
        <h2>Mechanical &amp; R&amp;D engineer</h2>
        <p>
          I initiated a robotic imaging probe project at VPIX Medical and co-led
          its design through verification. At KAIST, I developed flexible
          optical sensors using COMSOL, MEMS fabrication and MATLAB.
        </p>
        <div className="actions">
          <a href="/#projects" className="action">
            Explore my work <span>↓</span>
          </a>
          <a href={cv} target="_blank" rel="noreferrer">
            View CV ↗
          </a>
        </div>
      </div>
      <div className="diagram">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="178" strokeDasharray="1 6" />
          <circle cx="200" cy="200" r="191" strokeDasharray="18 282" />
          <path d="M0 200H400M200 0V400" />
          <circle cx="200" cy="200" r="163" />
        </svg>
        <div className="portraitFrame">
          <img src="/Me.png" width="391" height="353" alt="Ibrahim Bin Yasir" />
        </div>
        <div className="credential">
          KAIST <span>/</span> M.S. Robotics
        </div>
      </div>
    </section>
  );
}
