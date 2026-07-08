import Reveal from "./Reveal.jsx";

export default function Contact({ onHoverStart, onHoverEnd }) {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal>
          <h2 className="contact-title">
            Let's build something <span className="accent">great.</span>
          </h2>

          <p className="contact-sub">
            I'm currently open to Frontend Engineer opportunities,
            freelance projects, and collaborations.
          </p>

          <a
            href="mailto:vikasdayma900@gmail.com"
            className="contact-email"
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
          >
            vikasdayma900@gmail.com
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/vikasdayma"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/vikas-dayma-react/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}