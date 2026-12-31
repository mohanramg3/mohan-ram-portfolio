import { useState } from 'react';
import { X, Github, ExternalLink } from 'lucide-react';

export default function ProjectCard({ project, onViewDetails }) {
  const [preview, setPreview] = useState(false);
  const tech = project.technologies || [];

  return (
    <article className="group bg-surface-soft border border-soft rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-cyan/50 hover:shadow-[0_16px_40px_rgba(0,229,255,0.12)]">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent-cyan text-ink text-[11px] font-bold uppercase tracking-wide">
            Featured
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1 gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent-cyan mb-1">
            {project.subtitle}
          </p>
          <h3 className="text-xl font-bold text-ink-text">{project.title}</h3>
        </div>
        <p className="text-muted-soft text-sm leading-relaxed flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md border border-soft text-[11px] font-mono text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-2 pt-4 border-t border-soft flex items-center justify-between gap-2">
          <button
            onClick={() => onViewDetails(project.id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cyan hover:gap-2.5 transition-all"
          >
            View Details <ExternalLink size={15} />
          </button>
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="p-2 rounded-lg border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan transition-colors"
              >
                <Github size={16} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="p-2 rounded-lg border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan transition-colors"
              >
                <ExternalLink size={16} />
              </a>
            )}
            {project.image && (
              <button
                onClick={() => setPreview(true)}
                aria-label={`Preview ${project.title} image`}
                className="p-2 rounded-lg border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan transition-colors text-[11px] font-mono"
              >
                IMG
              </button>
            )}
          </div>
        </div>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setPreview(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreview(false)}
              aria-label="Close preview"
              className="absolute -top-10 right-0 p-2 text-white/80 hover:text-white"
            >
              <X size={22} />
            </button>
            <img
              src={project.image}
              alt={`${project.title} full preview`}
              className="w-full rounded-xl border border-soft"
            />
          </div>
        </div>
      )}
    </article>
  );
}
