import { useReveal } from "../hooks/useReveal.js";

export default function SkillRow({ name, pct }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className="skill-row">
      <span className="skill-name">{name}</span>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            width: visible ? `${pct}%` : "0%",
            transition: "width 1.4s cubic-bezier(.16,1,.3,1)",
          }}
        />
      </div>
      <span className="skill-pct">{pct}%</span>
    </div>
  );
}
