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
          Building products with purpose, performance, and precision.
        </Reveal>

        <div className="about-grid">
          <Reveal as="div" className="about-text" delay={0.1}>
            <p>
              I'm a frontend engineer based in <strong>Madhya Pradesh, India</strong>,
              passionate about building modern web applications that combine
              performance, scalability, and intuitive user experiences. I enjoy
              transforming complex ideas into clean, interactive products that
              people genuinely enjoy using.
            </p>

            <p>
              My primary stack includes <strong>React</strong>,{" "}
              <strong>Next.js</strong>, <strong>TypeScript</strong>, and{" "}
              <strong>Tailwind CSS</strong>. I also work with{" "}
              <strong>Three.js</strong>, <strong>Framer Motion</strong>,{" "}
              <strong>Supabase</strong>, <strong>Prisma</strong>, and{" "}
              <strong>PostgreSQL</strong> to build production-ready SaaS
              applications from frontend to backend.
            </p>

            <p>
              Recently, I've been focused on building AI-powered platforms like{" "}
              <strong>Momentum</strong> and <strong>FarmSync</strong>,
              exploring scalable architecture, real-time collaboration,
              interactive interfaces, and thoughtful motion that enhances the
              overall user experience.
            </p>
          </Reveal>

          <Reveal as="div" className="about-stats" delay={0.15}>
            <div className="stat-cell">
              <div className="num">3+</div>
              <div className="lbl">YEARS OF FRONTEND DEVELOPMENT</div>
            </div>

            <div className="stat-cell">
              <div className="num">10+</div>
              <div className="lbl">PROJECTS BUILT</div>
            </div>

            <div className="stat-cell">
              <div className="num">20+</div>
              <div className="lbl">TECHNOLOGIES USED</div>
            </div>

            <div className="stat-cell">
              <div className="num">2</div>
              <div className="lbl">AI SAAS PRODUCTS</div>
            </div>
          </Reveal>
        </div>

        <Skills />
        <Timeline />

      
      </div>
    </section>
  );
}