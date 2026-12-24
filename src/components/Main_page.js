import React, { useEffect, useRef, useState } from "react";
import About from "./About";
import { testimonials } from "../data";
import { Mark, cv } from "./Navbar";
const areas = [
  [
    "Product design",
    "From surgeon feedback to a surgical probe",
    "I initiated Drop-In Robo with surgeons, built alpha prototypes and co-designed the robotic grip. I wrote the assembly procedure, conducted FMEAs and collected verification data for the FDA 510(k) submission.",
    "Surgical robotics · Design transfer · FMEA · FDA 510(k)",
    "drop-in",
    "Drop-In Robo",
  ],
  [
    "Reliability",
    "Finding the cause of image drift",
    "I traced scanner drift to a slipping joint. After an adhesive change, the two-hour field-of-view change fell from 45–55% to 10–20% in the batches tested.",
    "Failure analysis · CAPA support · Verification",
    "failure",
    "Scanner drift",
  ],
  [
    "Precision assembly",
    "Making probe alignment repeatable",
    "I simulated the scanner mass in COMSOL and evaluated ten 3D printers to develop alignment guides for Pixection v2.0. Mean alignment error fell from 578 to 71 µm.",
    "COMSOL · Assembly guides · Optical alignment",
    "scanner",
    "Pixection v2.0",
  ],
  [
    "Optical sensing",
    "Making a force sensor 40% thinner",
    "I combined COMSOL simulations, MATLAB optimization and cleanroom fabrication to reduce sensor thickness from 2.0 to 1.2 mm while keeping optical transparency above 80%.",
    "MEMS · Ray optics · MATLAB",
    "mems",
    "Optical sensor V2",
  ],
  [
    "Soft robotics",
    "Testing a wearable wrist robot",
    "I co-designed and tested a wrist-assist glove powered by shape-memory alloy springs. The wearable weighed 151 g and delivered 1.32 N·m of extension torque. I was second author on the published study.",
    "SMA actuators · Prototype testing · Human–robot interaction",
    "wrist",
    "Wrist robot",
  ],
  [
    "Clinical support",
    "Helping teams use the device",
    "I supported clinical trial teams at three hospitals in Pakistan. My work included preparing sites and training staff on device procedures and study documentation.",
    "Clinical operations · Site training · eCRF · Trial Master File",
    "clinical",
    "Clinical trials",
  ],
];
const archive = [
  ["Optical force sensor", 1],
  ["MEMS fabrication", 0],
  ["SMA control", 4],
  ["Wrist robot", 2],
  ["Fingertip haptics", 3],
  ["Assistive finger", 5],
];
export default function MainPage() {
  const [area, pick] = useState(0),
    [person, select] = useState(0);
  const [, , copy, skills, id, label] = areas[area],
    t = testimonials[person];
  const viewer = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }, []);
  function go(project) {
    const win = viewer.current.contentWindow;
    win.location.replace("/work/?embed=1#" + project);
    document.getElementById("projects").scrollIntoView();
  }
  return (
    <main className="folio">
      <About />
      <section
        className="labSlot bound"
        id="projects"
        aria-label="Interactive projects"
      >
        <div className="labBar">
          <h2>
            <Mark />
            Work Experience
          </h2>
          <div>
            <button
              disabled={!ready}
              onClick={() => {
                document.getElementById("projects").scrollIntoView();
                viewer.current.contentDocument.getElementById("index")?.click();
              }}
            >
              {ready ? "All projects" : "Loading…"}
            </button>
            <a
              href="/work/"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => {
                e.currentTarget.href =
                  "/work/" + viewer.current.contentWindow.location.hash;
              }}
            >
              Expand ↗
            </a>
          </div>
        </div>
        <iframe
          id="viewer"
          title="Interactive 3D engineering projects"
          ref={viewer}
          src="/work/?embed=1"
          onLoad={() => {
            viewer.current.contentWindow.applyTheme?.(
              document.documentElement.dataset.theme,
              false,
            );
            setReady(true);
          }}
        />
      </section>
      <section className="bound chapter" id="skills">
        <div className="overline">Expertise</div>
        <h2>What I bring to a team</h2>
        <div className="choices">
          {areas.map(([name], i) => (
            <button
              key={name}
              aria-pressed={area === i}
              onClick={() => pick(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="skillStory" aria-live="polite">
          <div>
            <h3>{areas[area][1]}</h3>
            <small>{skills}</small>
          </div>
          <div>
            <p>{copy}</p>
            <button className="jump" onClick={() => go(id)}>
              Explore {label} ↑
            </button>
          </div>
        </div>
        <details>
          <summary>
            Original research projects <span>06</span>
          </summary>
          <div className="papers">
            {archive.map(([name, i]) => (
              <a key={i} href={"/project" + i}>
                {name} ↗
              </a>
            ))}
          </div>
        </details>
      </section>
      <section id="testimonials" className="bound chapter">
        <div className="overline">Testimonials</div>
        <div className="quotes">
          <div className="byline">
            <img loading="lazy" src={t.image} alt="" />
            <strong>{t.name}</strong>
            <small>{t.company}</small>
            <div className="choices">
              <button
                aria-label="Previous testimonial"
                onClick={() =>
                  select(
                    (person + testimonials.length - 1) % testimonials.length,
                  )
                }
              >
                ←
              </button>
              {person + 1} / {testimonials.length}
              <button
                aria-label="Next testimonial"
                onClick={() => select((person + 1) % testimonials.length)}
              >
                →
              </button>
            </div>
          </div>
          <blockquote aria-live="polite">“{t.quote}”</blockquote>
        </div>
      </section>
      <section id="contact" className="bound chapter">
        <div>
          <div className="overline">Contact</div>
          <h2>Let’s work together.</h2>
          <p>Have a device to develop or a research question to explore?</p>
          <a
            className="jump"
            href="https://www.linkedin.com/in/ibrahimbinyasir/"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn ↗
          </a>
          <div>
            <a className="jump" href={cv} download="Ibrahim_Bin_Yasir_CV.pdf">
              Download CV (PDF)
            </a>
          </div>
        </div>
        <form name="test" method="POST" action="/" data-netlify="true">
          <input type="hidden" name="form-name" value="test" />
          <label>
            Name
            <input required name="name" autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" required name="email" autoComplete="email" />
          </label>
          <label>
            Message
            <textarea required name="message" rows="3" />
          </label>
          <button type="submit" className="action">
            Send message ↗
          </button>
        </form>
      </section>
      <footer className="bound">
        <span>Ibrahim Bin Yasir · Daejeon, Korea</span>
        <a href="#about">Back to top ↑</a>
      </footer>
    </main>
  );
}
