import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile, footer } from '../data/profile';
import { navigation } from '../data/navigation';
import { scrollToSection, scrollToTop } from '../utils/scroll';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-soft bg-ink-surface/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <p className="font-mono font-bold text-lg text-ink-text">
              {profile.shortName}
              <span className="text-accent-cyan">.</span>
            </p>
            <p className="text-xs text-muted-soft mt-1">{footer.credit}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navigation.sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className="text-xs text-ink-muted hover:text-accent-cyan transition-colors"
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-full border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-full border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="p-2.5 rounded-full border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan transition-colors"
            >
              <Mail size={18} />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 rounded-full bg-accent-cyan text-ink hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-shadow"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-muted-soft">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
