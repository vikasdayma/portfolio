import Reveal from "./Reveal.jsx";

const STACK = [
  ["01", "React & TypeScript", "Component architecture, custom hooks, strict typing — built for apps that grow without breaking."],
  ["02", "Motion & Interaction", "GSAP, ScrollTrigger, Framer Motion — animation that supports the UX, never distracts from it."],
  ["03", "3D for the Web", "Three.js & React Three Fiber for immersive scenes, product visualizers, and WebGL experiments."],
  ["04", "Data & State", "Supabase, TanStack Query, RLS policies — full-stack comfort from schema to UI."],
  ["05", "Tailwind CSS", "Design systems and tokens — dark/light theming, semantic color scales, scalable utility patterns."],
  ["06", "Platform Work", "Shopify & WordPress builds for clients needing fast, reliable storefronts and CMS-driven sites."],
  ["07", "API Integration", "REST, OAuth flows, third-party SDKs — wiring real backends into clean frontend experiences."],
  ["08", "Performance", "Lighthouse-driven optimization — lazy loading, code splitting, render profiling."],
];

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <Reveal className="section-tag">
          <span className="bar" /> CAPABILITIES
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>
          The stack I build with, daily.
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
