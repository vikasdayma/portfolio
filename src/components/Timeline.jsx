import Reveal from "./Reveal.jsx";

const EXPERIENCE = [
  {
    date: "2025 — Present",
    role: "Independent / Founder",
    sub: "Frontend Engineer · Product Builder",
    desc: "Designing and building a full-stack project management SaaS solo — from database architecture and RLS policies to component systems and motion design.",
  },
  {
    date: "2023 — 2025",
    role: "Freelance Frontend Developer",
    sub: "Client Projects · Remote",
    desc: "Delivered responsive dashboards, landing pages, and Shopify/WordPress storefronts for clients across e-commerce and SaaS, with a focus on performance and interaction design.",
  },
  {
    date: "2022 — 2023",
    role: "Frontend Developer",
    sub: "Web Design & Development",
    desc: "Built and maintained interactive websites and 3D web experiences, working closely with designers to translate static comps into animated, production-ready interfaces.",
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
