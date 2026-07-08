import SkillRow from "./SkillRow.jsx";

const SKILLS = [
  { name: "React", pct: 92 },
  { name: "Next.js", pct: 90 },
  { name: "TypeScript", pct: 88 },
  { name: "JavaScript", pct: 90 },
  { name: "Tailwind CSS", pct: 92 },
  { name: "Responsive Design", pct: 90 },
  { name: "Framer Motion", pct: 86 },
  { name: "Three.js / React Three Fiber", pct: 82 },
];

export default function Skills() {
  return (
    <div className="skills-list">
      {SKILLS.map((s) => (
        <SkillRow key={s.name} name={s.name} pct={s.pct} />
      ))}
    </div>
  );
}
