import { Award, Calendar, ImageIcon } from 'lucide-react';
import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { certifications } from '../data/certifications';

export default function Achievements() {
  const items = certifications.items || [];
  const [preview, setPreview] = useState(null);

  return (
    <section id="achievements" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Achievements" title={certifications.heading} />

        {items.length === 0 ? (
          <p className="text-center text-muted-soft">Certifications and achievements will appear here.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((c, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 80}>
                <div className="h-full bg-surface-soft border border-soft rounded-2xl p-6 hover:border-accent-cyan/40 transition-colors">
                  <span className="inline-flex p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan mb-4">
                    <Award size={22} />
                  </span>
                  <h3 className="font-bold text-ink-text">{c.title}</h3>
                  <p className="text-sm text-muted-soft mt-1">{c.issuer}</p>
                  {c.date && (
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-cyan mt-3">
                      <Calendar size={12} /> {c.date}
                    </p>
                  )}
                  {c.description && (
                    <p className="text-xs text-muted-soft mt-3 leading-relaxed">{c.description}</p>
                  )}
                  {c.image && (
                    <button
                      onClick={() => setPreview(c)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan hover:gap-2.5 transition-all"
                    >
                      <ImageIcon size={13} /> View Certificate
                    </button>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

        {preview && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4"
            onClick={() => setPreview(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${preview.title} certificate preview`}
          >
            <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
              <img
                src={preview.image}
                alt={`${preview.title} certificate`}
                className="w-full rounded-xl border border-soft"
              />
              <button
                onClick={() => setPreview(null)}
                className="mt-4 w-full py-2.5 rounded-xl bg-accent-cyan text-ink font-semibold text-sm"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
