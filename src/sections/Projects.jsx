import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import ProjectCard from '../components/ProjectCard';
import { projects, projectCategories } from '../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const visible = projects.filter((p) => filter === 'all' || p.category === filter);

  const openDetails = (id) => navigate(`/projects/${id}`);

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected Projects."
          subtitle="A collection of applications and solutions built to solve practical problems and explore modern technologies."
        />

        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {projectCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  filter === c.id
                    ? 'bg-accent-cyan text-ink shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                    : 'border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <ScrollReveal key={p.id} delay={(i % 3) * 80}>
              <ProjectCard project={p} onViewDetails={openDetails} />
            </ScrollReveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-muted-soft py-12">
            No projects in this category yet — check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
