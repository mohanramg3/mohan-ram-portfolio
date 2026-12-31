import { GraduationCap, BookMarked, FolderGit2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { education } from '../data/education';

export default function Education() {
  const entries = education.entries || [];

  return (
    <section id="education" className="py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Education" title={education.heading} />

        {entries.length === 0 ? (
          <p className="text-center text-muted-soft">Education details will appear here.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {entries.map((e, i) => (
              <ScrollReveal key={i} delay={i * 100} className={entries.length === 1 ? 'md:col-span-2' : ''}>
                <div className="h-full bg-surface-soft border border-soft rounded-2xl p-7 hover:border-accent-cyan/40 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan">
                      <GraduationCap size={22} />
                    </span>
                    {e.period && (
                      <span className="font-mono text-[11px] text-accent-cyan border border-soft rounded-lg px-2.5 py-1">
                        {e.period}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-ink-text text-lg">{e.degree}</h3>
                  <p className="text-sm text-muted-soft mt-1">{e.institution}</p>

                  {e.coursework?.length > 0 && (
                    <div className="mt-5">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-text mb-2">
                        <BookMarked size={13} className="text-accent-cyan" /> Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {e.coursework.map((c) => (
                          <span key={c} className="px-2.5 py-1 rounded-md bg-ink-surface border border-soft text-[11px] text-ink-muted">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {e.projects?.length > 0 && (
                    <div className="mt-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-text mb-2">
                        <FolderGit2 size={13} className="text-accent-cyan" /> Academic Projects
                      </p>
                      <ul className="space-y-1.5">
                        {e.projects.map((p) => (
                          <li key={p} className="text-sm text-muted-soft">• {p}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {e.additional && (
                    <p className="mt-5 text-sm text-muted-soft leading-relaxed border-t border-soft pt-4">
                      {e.additional}
                    </p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
