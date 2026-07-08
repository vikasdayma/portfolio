import Reveal from "./Reveal.jsx";

const STACK = [
  [
    "01",
    "React & Next.js",
    "Building scalable, component-driven applications with reusable architecture, custom hooks, and modern React patterns.",
  ],
  [
    "02",
    "TypeScript",
    "Writing type-safe, maintainable code that improves reliability and developer experience across large projects.",
  ],
  [
    "03",
    "UI Animation",
    "Creating polished user experiences with Framer Motion and GSAP through meaningful micro-interactions and smooth page transitions.",
  ],
  [
    "04",
    "3D Experiences",
    "Building interactive WebGL experiences using Three.js and React Three Fiber for immersive interfaces and product showcases.",
  ],
  [
    "05",
    "Backend Integration",
    "Connecting modern frontends with Supabase, PostgreSQL, Prisma, and REST APIs to build complete full-stack applications.",
  ],
  [
    "06",
    "Design Systems",
    "Developing responsive interfaces with Tailwind CSS, reusable UI components, and consistent design patterns.",
  ],
  [
    "07",
    "Performance",
    "Optimizing applications with lazy loading, code splitting, image optimization, and efficient rendering strategies.",
  ],
  [
    "08",
    "Product Development",
    "Building production-ready SaaS applications with a focus on usability, accessibility, scalability, and maintainable code.",
  ],
];

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <Reveal className="section-tag">
          <span className="bar" /> CAPABILITIES
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>
         Core Technologies
        </Reveal>
        <Reveal as="p" className="section-desc" delay={0.1}>
          Not a list of every tool I've touched — just what I reach for when it's time to ship something that holds
          up.
        </Reveal>

        <div className="stack-grid">
          {STACK.map(([num, title, desc], i) => (
            <Reveal key={num} className="stack-cell" delay={(i % 4) * 0.06}>
              <div className="num">{num}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
