import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Layers, ListChecks, Workflow, AlertTriangle, GraduationCap } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { scrollToTop } from '../utils/scroll';

function Section({ icon: Icon, title, children }) {
  return (
    <ScrollReveal className="mt-12">
      <h2 className="inline-flex items-center gap-2.5 text-xl sm:text-2xl font-bold text-ink-text mb-4">
        <span className="p-2 rounded-lg bg-accent-cyan/10 text-accent-cyan">
          <Icon size={18} />
        </span>
        {title}
      </h2>
      {children}
    </ScrollReveal>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-muted-soft leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-cyan shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    scrollToTop();
  }, [id]);

  if (!project) return <Navigate to="/404" replace />;

  const tech = project.technologies || [];

  return (
    <div className="pt-24 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-soft hover:text-accent-cyan transition-colors"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        {/* Header */}
        <header className="mt-8">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-3">
            {project.subtitle} {project.category ? `• ${project.category}` : ''}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink-text leading-tight">{project.title}</h1>

          {tech.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg border border-soft bg-surface-soft text-xs font-mono text-ink-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {(project.github || project.demo) && (
            <div className="flex flex-wrap gap-3 mt-6">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-cyan text-ink text-sm font-semibold hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all"
                >
                  <Github size={16} /> View Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-soft text-ink-text text-sm font-semibold hover:border-accent-cyan hover:text-accent-cyan transition-all"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          )}
        </header>

        {/* Hero image */}
        {project.image && (
          <ScrollReveal className="mt-10">
            <img
              src={project.image}
              alt={`${project.title} hero image`}
              className="w-full aspect-video object-cover rounded-2xl border border-soft"
            />
          </ScrollReveal>
        )}

        {project.overview && (
          <Section icon={Layers} title="Overview">
            <p className="text-base sm:text-lg text-muted-soft leading-relaxed">{project.overview}</p>
          </Section>
        )}

        {project.problem && (
          <Section icon={AlertTriangle} title="The Problem">
            <p className="text-sm sm:text-base text-muted-soft leading-relaxed">{project.problem}</p>
          </Section>
        )}

        {project.solution && (
          <Section icon={Workflow} title="The Solution">
            <p className="text-sm sm:text-base text-muted-soft leading-relaxed">{project.solution}</p>
          </Section>
        )}

        {project.features?.length > 0 && (
          <Section icon={ListChecks} title="Key Features">
            <List items={project.features} />
          </Section>
        )}

        {project.architecture?.length > 0 && (
          <Section icon={Workflow} title="Architecture & Workflow">
            <List items={project.architecture} />
          </Section>
        )}

        {project.screenshots?.length > 0 && (
          <Section icon={ExternalLink} title="Screenshots">
            <div className="grid sm:grid-cols-2 gap-4">
              {project.screenshots.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  loading="lazy"
                  className="w-full aspect-video object-cover rounded-xl border border-soft"
                />
              ))}
            </div>
          </Section>
        )}

        {project.challenges?.length > 0 && (
          <Section icon={AlertTriangle} title="Challenges">
            <List items={project.challenges} />
          </Section>
        )}

        {project.learnings?.length > 0 && (
          <Section icon={GraduationCap} title="What I Learned">
            <List items={project.learnings} />
          </Section>
        )}

        <div className="mt-16 border-t border-soft pt-8">
          <p className="font-mono text-xs text-ink-muted mb-4">Interested in this work?</p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-cyan text-ink text-sm font-semibold hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all"
            >
              Get in Touch
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-soft text-ink-text text-sm font-semibold hover:border-accent-cyan hover:text-accent-cyan transition-all"
            >
              Email Me
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
