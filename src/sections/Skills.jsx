import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import SkillCard from '../components/SkillCard';
import { skillCategories } from '../data/skills';

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0]?.id || '');
  const active = skillCategories.find((c) => c.id === activeTab) || skillCategories[0];

  return (
    <section id="skills" className="py-24 sm:py-28 bg-ink-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="My Technical Arsenal."
          subtitle="Tools and technologies I work with, organized by area of focus."
        />

        <ScrollReveal>
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeTab === cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  activeTab === cat.id
                    ? 'bg-accent-cyan text-ink shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                    : 'border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div
          role="tabpanel"
          aria-label={active?.label}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {active?.skills.map((s, i) => (
            <ScrollReveal key={s.name} delay={i * 50}>
              <SkillCard skill={s} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
