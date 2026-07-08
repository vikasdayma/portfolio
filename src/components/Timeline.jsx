import Reveal from "./Reveal.jsx";

const EXPERIENCE = [
  {
    date: "Mar 2026 — May 2026",
    role: "Frontend Developer Intern",
    sub: "Zolosoft",
    desc: "Developed responsive React interfaces, collaborated with the development team to build reusable UI components, integrated REST APIs, and improved application performance and user experience.",
  },
  {
    date: "Oct 2025 — Jan 2026",
    role: "Frontend Developer Intern",
    sub: "AlertCode",
    desc: "Built modern frontend features using React and TypeScript, fixed UI issues, optimized responsive layouts, and collaborated with developers to deliver production-ready web applications.",
  },
  {
    date: "2025 — Present",
    role: "Personal Projects",
    sub: "AI SaaS & Frontend Development",
    desc: "Building AI-powered products including Momentum and FarmSync while exploring modern frontend architecture, animations, Three.js, and scalable React applications.",
  },
];

export default function Timeline() {
  return (
    <>
      <Reveal className="section-tag" style={{ marginTop: 96 }}>
        <span className="bar" /> EXPERIENCE
      </Reveal>
      <Reveal as="h2" className="section-title" delay={0.05}>
        Where I've worked.
      </Reveal>

      <div className="timeline">
        {EXPERIENCE.map((item, i) => (
          <Reveal as="div" className="timeline-item" key={item.date} delay={i * 0.05}>
            <div className="tl-date">{item.date}</div>
            <div className="tl-dot" />
            <div className="tl-content">
              <h4>{item.role}</h4>
              <span className="tl-role">{item.sub}</span>
              <p>{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
