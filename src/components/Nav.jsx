import { useEffect, useState } from "react";

export default function Nav({ onHoverStart, onHoverEnd }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <div className="logo">
        <span className="dot" /> vikas.dev
      </div>
      <div className="nav-links">
        <a href="#work">Work</a>
        <a href="#stack">Stack</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="#resume" className="nav-cta" onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
        Resume ↓
      </a>
    </nav>
  );
}
