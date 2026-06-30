import Reveal from "./Reveal.jsx";

export default function Contact({ onHoverStart, onHoverEnd }) {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal>
          <h2 className="contact-title">
            Got something worth <span className="accent">building?</span>
          </h2>
          <p className="contact-sub">Open to freelance projects, collaborations, and full-time roles.</p>
          <a href="mailto:hello@vikas.dev" className="contact-email" onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
            hello@vikas.dev
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <div className="contact-links">
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter / X</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
