import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { profile } from '../data/profile';

export default function DevelopmentProcess() {
  const { steps } = profile.process;

  return (
    <section className="py-24 sm:py-28 bg-ink-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Process" title={profile.process.heading} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <ScrollReveal key={s.number} delay={i * 90}>
              <div className="group relative h-full bg-surface-soft border border-soft rounded-2xl p-7 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent-cyan/50">
                <span className="absolute -top-3 -right-1 font-mono text-7xl font-extrabold text-ink-text/5 group-hover:text-accent-cyan/10 transition-colors select-none">
                  {s.number}
                </span>
                <p className="font-mono text-xs text-accent-cyan mb-3">{s.number}</p>
                <h3 className="font-bold text-ink-text text-lg tracking-wide">{s.title}</h3>
                <p className="mt-2.5 text-sm text-muted-soft leading-relaxed">{s.text}</p>
                <span className="block h-0.5 w-10 bg-gradient-to-r from-accent-cyan to-accent-violet mt-5 rounded-full group-hover:w-full transition-all duration-500" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
