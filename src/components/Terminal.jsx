import { useEffect, useState } from "react";

const LINES = [
  <>
    <span className="c1">const</span> me = {"{"}
  </>,
  <>
    &nbsp;&nbsp;name: <span className="c4">"Vikas Dayma"</span>,
  </>,
  <>
    &nbsp;&nbsp;role: <span className="c4">"Frontend Engineer"</span>,
  </>,
  <>
    &nbsp;&nbsp;specializesIn: [
    <span className="c4">"React"</span>,{" "}
    <span className="c4">"Next.js"</span>,{" "}
    <span className="c4">"TypeScript"</span>,{" "}
    <span className="c4">"Three.js"</span>
    ],
  </>,
  <>
    &nbsp;&nbsp;currentlyBuilding:{" "}
    <span className="c4">"AI-powered SaaS Platform"</span>,
  </>,
  <>
    &nbsp;&nbsp;focus:{" "}
    <span className="c4">"Interactive UI & Product Engineering"</span>,
  </>,
  <>
    &nbsp;&nbsp;status: <span className="c2">"Open to Frontend Roles"</span>
  </>,
  <>{"};"}</>,
];

export default function Terminal({ started }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started || count >= LINES.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), 260);
    return () => clearTimeout(t);
  }, [started, count]);

  return (
    <div className="hero-terminal" style={fadeStyle(started, 0.8)}>
      <div className="term-bar">
        <span className="term-dot" />
        <span className="term-dot" />
        <span className="term-dot" />
        <span className="term-label">whoami.ts</span>
      </div>
      <div className="term-body">
        {LINES.slice(0, count).map((l, i) => (
          <div key={i}>{l}</div>
        ))}
        {count >= LINES.length && <span className="cursor-blink" />}
      </div>
    </div>
  );
}

function fadeStyle(started, delay) {
  return {
    opacity: started ? 1 : 0,
    transform: started ? "translateY(0)" : "translateY(20px)",
    transition: `opacity .8s ease ${delay}s, transform .8s ease ${delay}s`,
  };
}
