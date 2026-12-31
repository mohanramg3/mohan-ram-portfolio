import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { experience } from '../data/experience';

export default function Experience() {
  const entries = experience.entries || [];

  return (
    <section id="experience" className="py-24 sm:py-28 bg-ink-surface/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Experience" title={experience.heading} />

        {entries.length === 0 ? (
          <p className="text-center text-muted-soft">Experience entries will appear here.</p>
        ) : (
          <div className="relative border-l-2 border-soft ml-3 space-y-10">
            {entries.map((e, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="relative pl-8">
                  <span className="absolute -left-[13px] top-1.5 p-1.5 rounded-full bg-ink-surface border-2 border-accent-cyan text-accent-cyan">
                    <Briefcase size={12} />
                  </span>
                  <div className="bg-surface-soft border border-soft rounded-2xl p-6 hover:border-accent-cyan/40 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-ink-text">{e.role}</h3>
                      {e.period && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-cyan">
                          <Calendar size={12} /> {e.period}
                        </span>
                      )}
                    </div>
                    {e.organization && (
                      <p className="text-sm font-semibold text-muted-soft mb-3">{e.organization}</p>
                    )}
                    {e.description && (
                      <p className="text-sm text-muted-soft leading-relaxed">{e.description}</p>
                    )}

                    {e.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {e.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md border border-soft text-[11px] font-mono text-ink-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {e.accomplishments?.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {e.accomplishments.map((a) => (
                          <li key={a} className="flex items-start gap-2 text-sm text-muted-soft">
                            <CheckCircle2 size={15} className="text-accent-cyan mt-0.5 shrink-0" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
