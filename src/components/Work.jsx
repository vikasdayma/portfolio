import Reveal from "./Reveal.jsx";

const PROJECTS = [
  {
    year: "2025 — Ongoing",
    cat: "Product / SaaS",
    title: "Project Management Platform",
    desc: "A ClickUp-style workspace tool built end-to-end — Workspace → Space → List → Task hierarchy, atomic Postgres RPCs for data integrity, custom status systems per workspace, and a fully optimistic, cache-synced UI.",
    tags: ["React", "TypeScript", "Supabase", "TanStack Query", "PostgreSQL"],
  },
  {
    year: "2024",
    cat: "Interactive / WebGL",
    title: "3D Product Visualizer",
    desc: "An interactive Three.js / React Three Fiber experience built for a client-facing landing page — real-time lighting, scroll-driven camera movement, and mobile-optimized fallbacks.",
    tags: ["React Three Fiber", "GSAP", "WebGL"],
  },
  {
    year: "2024",
    cat: "E-commerce",
    title: "Shopify Storefront Builds",
    desc: "Custom storefront development and theme customization for cross-border e-commerce clients — performance-tuned, conversion-focused, fully responsive.",
    tags: ["Shopify", "Liquid", "JavaScript"],
  },
];

export default function Work({ onHoverStart, onHoverEnd }) {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal className="section-tag">
          <span className="bar" /> SELECTED WORK
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>
          A few projects worth a closer look.
        </Reveal>

        <div style={{ marginTop: 24 }}>
          {PROJECTS.map((item, i) => (
            <Reveal as="div" key={item.title} className="work-item" delay={i * 0.05}>
              <div className="work-meta">
                <span className="year">{item.year}</span>
                {item.cat}
              </div>
              <div>
                <div className="work-title">{item.title}</div>
                <div className="work-desc">{item.desc}</div>
                <div className="work-tags">
                  {item.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <a href="#" className="work-link" onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
                View case study
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
