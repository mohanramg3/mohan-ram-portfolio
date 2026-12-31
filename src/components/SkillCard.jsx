export default function SkillCard({ skill }) {
  return (
    <div
      tabIndex={0}
      className="bg-surface-soft border border-soft rounded-xl px-4 py-3.5 transition-all duration-200 hover:border-accent-cyan/60 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
    >
      <p className="font-semibold text-sm text-ink-text">{skill.name}</p>
      {skill.note && <p className="text-xs text-muted-soft mt-0.5">{skill.note}</p>}
    </div>
  );
}
