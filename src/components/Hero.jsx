import { useRef } from "react";
import Magnetic from "./Magnetic.jsx";
import Terminal from "./Terminal.jsx";

const HERO_LINES = [["Building interfaces that"], ["feel ", "considered", ","], ["not assembled."]];

export default function Hero({ started, onHoverStart, onHoverEnd }) {
  const gridRef = useRef(null);

  const onMouseMove = (e) => {
    if (!gridRef.current) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 16;
    const y = (e.clientY / window.innerHeight - 0.5) * 16;
    gridRef.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  return (
    <section className="hero" onMouseMove={onMouseMove}>
      <div className="hero-bg-grid" ref={gridRef} />
      <div className="hero-glow" />
      <div className="wrap hero-content">
        <div className="avail-badge" style={fadeStyle(started, 0)}>
          <span className="avail-dot" /> Open to full-time roles & freelance work
        </div>

        <div className="eyebrow" style={fadeStyle(started, 0.1)}>
          <span className="bar" /> FRONTEND ENGINEER — REACT / TYPESCRIPT / WEBGL
        </div>

        <h1>
          {HERO_LINES.map((line, i) => (
            <span className="line" key={i}>
              {line.map((word, j) => (
                <span
                  key={j}
                  className={word === "considered" ? "accent" : undefined}
                  style={{
                    transform: started ? "translateY(0%)" : "translateY(110%)",
                    transition: `transform 1s cubic-bezier(.16,1,.3,1) ${0.25 + i * 0.12}s`,
                  }}
                >
                  {word}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="hero-sub" style={fadeStyle(started, 0.55)}>
          I'm Vikas — a frontend developer working across <strong>React</strong>, <strong>TypeScript</strong>, and{" "}
          <strong>Three.js / React Three Fiber</strong>, currently building a full-stack project management platform
          from the ground up.
        </p>

        <div className="hero-actions" style={fadeStyle(started, 0.65)}>
          <Magnetic className="btn-primary" href="#work" onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
            View selected work →
          </Magnetic>
          <a className="btn-secondary" href="#contact" onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
            Get in touch
          </a>
        </div>

        <Terminal started={started} />
      </div>

      <div className="scroll-cue">
        <div className="scline" />
        SCROLL
      </div>
    </section>
  );
}

function fadeStyle(started, delay) {
  return {
    opacity: started ? 1 : 0,
    transform: started ? "translateY(0)" : "translateY(20px)",
    transition: `opacity .6s ease ${delay}s, transform .6s ease ${delay}s`,
  };
}
