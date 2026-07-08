import Reveal from "./Reveal.jsx";

const PROJECTS = [
  {
    year: "2026",
    cat: "AI SaaS",
    title: "Momentum",
    link: "https://momentum-tawny-zeta.vercel.app/",
    desc: "An AI-powered productivity and team collaboration platform featuring collaborative workspaces, hierarchical task management, role-based access, AI assistance, and real-time synchronization. Built with a scalable architecture using Next.js, Supabase, PostgreSQL, and React Query.",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "React Query",
    ],
  },
  {
    year: "2026",
    cat: "AgriTech SaaS",
    title: "FarmSync",
    link: "https://farm-sync-two.vercel.app/",
    desc: "A full-stack agriculture platform connecting farmers, agronomists, and administrators through role-based dashboards, farm management, analytics, a multi-vendor marketplace, and interactive 3D profile experiences.",
    tags: [
      "Next.js",
      "TypeScript",
      "React Query",
      "Tailwind CSS",
      "Three.js",
    ],
  },
  {
    year: "2026",
    cat: "Portfolio",
    title: "Developer Portfolio",
    link: "https://portfolio-vikas-olive.vercel.app/",
    desc: "A modern developer portfolio focused on storytelling, immersive animations, smooth interactions, and responsive design. Built to showcase projects through refined UI, motion design, and high-performance frontend engineering.",
    tags: [
      "React",
      "GSAP",
      "Framer Motion",
      "Three.js",
    ],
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
          <a
  href={item.link}
  target="_blank"
  rel="noopener noreferrer"
  className="work-link"
  onMouseEnter={onHoverStart}
  onMouseLeave={onHoverEnd}
>
  Live Demo
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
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
