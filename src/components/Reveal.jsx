import { useReveal } from "../hooks/useReveal.js";

/**
 * Generic scroll-reveal wrapper. Wrap any element to fade + slide it in
 * once it scrolls into the viewport.
 *
 * Usage: <Reveal as="h2" className="section-title" delay={0.1}>Title</Reveal>
 */
export default function Reveal({ as: Tag = "div", className = "", style = {}, delay = 0, children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.9s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}s`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
