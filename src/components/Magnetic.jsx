import { useRef, useState } from "react";

/**
 * Wraps a button/link so it "pulls" toward the cursor on hover,
 * then springs back on mouse leave. Replaces the GSAP magnetic-hover effect.
 */
export default function Magnetic({ as: Tag = "a", className = "", children, ...props }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMouseMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    setPos({ x: x * 0.35, y: y * 0.45 });
  };
  const onMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: pos.x === 0 && pos.y === 0 ? "transform 0.5s cubic-bezier(.2,1.4,.4,1)" : "transform 0.15s ease-out",
        display: "inline-flex",
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
