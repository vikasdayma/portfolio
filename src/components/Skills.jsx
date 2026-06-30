import SkillRow from "./SkillRow.jsx";

const SKILLS = [
  { name: "React / TypeScript", pct: 95 },
  { name: "Tailwind CSS", pct: 92 },
  { name: "GSAP / Motion", pct: 88 },
  { name: "Three.js / R3F", pct: 80 },
  { name: "Supabase / Postgres", pct: 78 },
  { name: "Shopify / WordPress", pct: 85 },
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
