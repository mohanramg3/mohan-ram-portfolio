import { useState, useRef, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { navigation } from '../data/navigation';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToSection } from '../utils/scroll';

const sectionIds = navigation.sections.map((s) => s.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink/85 dark:bg-ink/85 backdrop-blur-lg border-b border-soft shadow-lg shadow-black/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => go('home')}
          className="font-mono font-bold text-lg tracking-tight text-ink-text hover:text-accent-cyan transition-colors"
          aria-label="Go to home section"
        >
          {profile.shortName}
          <span className="text-accent-cyan">.</span>
        </button>

        <div className="hidden lg:flex items-center gap-6">
          {navigation.sections.map((s) => (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              className={`text-sm transition-colors hover:text-accent-cyan ${
                active === s.id ? 'text-accent-cyan font-semibold' : 'text-ink-muted'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={profile.resume}
            download
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-cyan text-ink text-sm font-semibold hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-all"
          >
            <FileText size={16} /> Resume
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="lg:hidden p-2 rounded-lg border border-soft text-ink-text"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-ink/95 dark:bg-ink/95 backdrop-blur-lg border-t border-soft">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navigation.sections.map((s) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active === s.id
                    ? 'text-accent-cyan bg-ink-surface'
                    : 'text-ink-muted hover:text-ink-text'
                }`}
              >
                {s.label}
              </button>
            ))}
            <a
              href={profile.resume}
              download
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent-cyan text-ink text-sm font-semibold"
            >
              <FileText size={16} /> Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
