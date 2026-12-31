import { Code2, BrainCircuit, Lightbulb, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { profile } from '../data/profile';

const pointIcons = [Code2, BrainCircuit, Lightbulb, BookOpen];

export default function About() {
  const { about } = profile;

  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="About Me" title={about.heading} />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <ScrollReveal className="lg:col-span-3 space-y-6">
            <p className="text-lg sm:text-xl leading-relaxed text-ink-text font-medium">
              {about.intro}
            </p>
            <p className="leading-relaxed text-muted-soft">{about.journey}</p>
            <blockquote className="border-l-2 border-accent-cyan pl-5 py-1 text-ink-text italic leading-relaxed">
              {about.philosophy}
            </blockquote>
            {/* Tech-oriented About Image */}
              <img
                src="https://media.istockphoto.com/id/1413922045/vector/programming-at-home.jpg?s=612x612&w=0&k=20&c=_5UhZu0-etj-lWZorNUAkF_PEqXfHpuf44dCeWeCOvc="
                alt="Technology and creative development"
                className="w-full h-full sm:h-112 object-cover rounded-2xl border border-soft shadow-xl"
              />
          </ScrollReveal>

          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {about.points.map((p, i) => {
              const Icon = pointIcons[i % pointIcons.length];
              return (
                <ScrollReveal key={p.title} delay={i * 80}>
                  <div className="h-full bg-surface-soft border border-soft rounded-2xl p-5 transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-0.5">
                    <span className="inline-flex p-2.5 rounded-xl bg-accent-cyan/10 text-accent-cyan mb-3">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-bold text-ink-text text-sm">{p.title}</h3>
                    <p className="text-xs text-muted-soft mt-1.5 leading-relaxed">{p.text}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
