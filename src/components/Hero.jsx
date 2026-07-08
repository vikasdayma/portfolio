import { useRef } from "react";
import Magnetic from "./Magnetic.jsx";
import Terminal from "./Terminal.jsx";

const HERO_LINES = [["VIKAS"], ["DAYMA"]];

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
          <span className="avail-dot" />
          Open to Frontend Engineering Opportunities
        </div>

        <div className="eyebrow" style={fadeStyle(started, 0.1)}>
          <span className="bar" />
          FRONTEND ENGINEER • REACT • NEXT.JS • TYPESCRIPT
        </div>

        <h1 className=" flex gap-6 ">
          {HERO_LINES.map((line, i) => (
            <span className="  " key={i}>
              {line.map((word, j) => (
                <span
                  key={j}
                  className="accet"
                  style={{
                    transform: started
                      ? "translateY(0%)"
                      : "translateY(110%)",
                    transition: `transform 1s cubic-bezier(.16,1,.3,1) ${
                      0.25 + i * 0.12
                    }s`,
                  }}
                >
                  {word}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="hero-sub" style={fadeStyle(started, 0.55)}>
          I build modern, high-performance web applications with{" "}
          <strong>React</strong>, <strong>Next.js</strong>, and{" "}
          <strong>TypeScript</strong>, combining clean architecture,
          polished animations, and intuitive user experiences.
        </p>

        <div className="hero-actions" style={fadeStyle(started, 0.65)}>
          <Magnetic
            className="btn-primary"
            href="#work"
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
          >
            Explore Projects →
          </Magnetic>

          <a
            className="btn-secondary"
            href="#contact"
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
          >
            Let's Connect
          </a>
        </div>

        <Terminal started={started} />
      </div>

      {/* <div className="scroll-cue">
        <div className="scline" />
        SCROLL
      </div> */}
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