export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center';
  return (
    <div className={`${alignment} max-w-2xl mx-auto mb-14`}>
      {eyebrow && (
        <p className="font-mono text-xs tracking-widest uppercase text-accent-cyan mb-3">{eyebrow}</p>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-text leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-muted-soft text-base sm:text-lg">{subtitle}</p>}
    </div>
  );
}
