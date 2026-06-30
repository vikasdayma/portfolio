import Reveal from "./Reveal.jsx";
import Magnetic from "./Magnetic.jsx";
import Skills from "./Skills.jsx";
import Timeline from "./Timeline.jsx";

export default function About({ onHoverStart, onHoverEnd }) {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal className="section-tag">
          <span className="bar" /> ABOUT
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>
          Frontend by trade, builder by habit.
        </Reveal>

        <div className="about-grid">
          <Reveal as="div" className="about-text" delay={0.1}>
            <p>
              I'm a frontend developer based in <strong>Madhya Pradesh, India</strong>, working across client
              projects and my own product builds. Most of my time goes into <strong>React</strong> and{" "}
              <strong>TypeScript</strong>, but I care just as much about the layer most developers skip — the
              motion, the feel, the small interactions that make an interface trustworthy.
            </p>
            <p>
              Right now I'm deep in building a full project management SaaS solo — auth, RLS policies, data hooks,
              UI, all of it — which has sharpened how I think about state, architecture, and shipping things that
              actually hold up.
            </p>
            <p>
              Outside of client work, I run an AI-assisted history production pipeline and spend time exploring 3D
              web experiences for fun.
            </p>
          </Reveal>
          <Reveal as="div" className="about-stats" delay={0.15}>
            <div className="stat-cell">
              <div className="num">4+</div>
              <div className="lbl">YEARS BUILDING FOR THE WEB</div>
            </div>
            <div className="stat-cell">
              <div className="num">15+</div>
              <div className="lbl">CLIENT PROJECTS SHIPPED</div>
            </div>
            <div className="stat-cell">
              <div className="num">3</div>
              <div className="lbl">CORE STACKS — REACT / 3D / SHOPIFY</div>
            </div>
            <div className="stat-cell">
              <div className="num">1</div>
              <div className="lbl">SAAS PRODUCT IN PROGRESS</div>
            </div>
          </Reveal>
        </div>

        <Skills />
        <Timeline />

        <Reveal className="resume-box" id="resume">
          <div>
            <h3>Want the short version?</h3>
            <p>Download a one-page PDF resume with my full work history, skills, and links — no scrolling required.</p>
          </div>
          <Magnetic className="btn-primary" href="#" onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
            Download résumé ↓
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
