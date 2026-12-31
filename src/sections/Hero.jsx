import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Mail, Terminal, Sparkles, Braces } from 'lucide-react';
import { profile } from '../data/profile';
import { scrollToSection } from '../utils/scroll';

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Hero() {
  const { hero } = profile;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 right-0 w-[36rem] h-[36rem] rounded-full bg-accent-cyan/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] rounded-full bg-accent-violet/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center w-full">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {profile.availability?.isAvailable && (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-cyan/40 bg-accent-cyan/5 text-xs font-mono text-accent-cyan mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
              </span>
              {profile.availability.label}
            </span>
          )}

          <p className="font-mono text-sm tracking-[0.25em] text-accent-cyan mb-3">{hero.greeting}</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink-text leading-[1.1]">
            {profile.name}
          </h1>
          <h2 className="mt-3 text-xl sm:text-2xl font-bold font-mono bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
            {hero.role}
          </h2>
          <p className="mt-5 max-w-lg text-muted-soft leading-relaxed">{hero.intro}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {hero.labels.map((l) => (
              <span
                key={l}
                className="px-3 py-1.5 rounded-lg border border-soft text-xs font-mono text-ink-muted bg-surface-soft"
              >
                {l}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-cyan text-ink font-semibold text-sm hover:shadow-[0_0_28px_rgba(0,229,255,0.4)] hover:-translate-y-0.5 transition-all"
            >
              {hero.primaryCta} <ArrowRight size={17} />
            </button>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-soft text-ink-text font-semibold text-sm hover:border-accent-cyan hover:text-accent-cyan hover:-translate-y-0.5 transition-all"
            >
              <Download size={17} /> {hero.secondaryCta}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                className="p-2.5 rounded-full border border-soft text-ink-muted hover:text-accent-cyan hover:border-accent-cyan hover:-translate-y-0.5 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — creative visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="relative hidden lg:block h-[30rem]"
          aria-hidden="true"
        >
          {/* animated gradient orb */}
          <motion.div
            animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-br from-accent-cyan/30 via-accent-violet/25 to-transparent blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-3xl border border-soft bg-ink-surface/60 backdrop-blur-sm shadow-2xl"
          />
          <img
            src={profile.image}
            alt={profile.name}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-3xl object-cover shadow-xl"
          />

          {/* floating code card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute top-8 right-4 bg-ink-surface/90 border border-soft rounded-xl px-4 py-3 font-mono text-xs shadow-xl"
          >
            <p className="text-accent-violet">const <span className="text-ink-text">dev</span> = {'{'}</p>
            <p className="text-ink-muted pl-4">name: <span className="text-accent-cyan">'Mohan Ram G.'</span>,</p>
            <p className="text-ink-muted pl-4">focus: <span className="text-accent-cyan">'building things'</span></p>
            <p className="text-accent-violet">{'}'}</p>
          </motion.div>

          {/* floating terminal chip */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-10 left-2 flex items-center gap-3 bg-ink-surface/90 border border-soft rounded-xl px-4 py-3 shadow-xl"
          >
            <span className="p-2 rounded-lg bg-accent-cyan/10 text-accent-cyan"><Terminal size={16} /></span>
            <div>
              <p className="text-xs font-semibold text-ink-text">npm run build</p>
              <p className="text-[11px] font-mono text-accent-cyan">✓ compiled successfully</p>
            </div>
          </motion.div>

          {/* floating AI chip */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
            className="absolute top-1/3 left-0 flex items-center gap-2 bg-ink-surface/90 border border-soft rounded-xl px-3.5 py-2.5 shadow-xl"
          >
            <span className="p-1.5 rounded-lg bg-accent-violet/10 text-accent-violet"><Sparkles size={14} /></span>
            <p className="text-xs text-ink-text font-semibold">AI & RAG</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 2.2 }}
            className="absolute bottom-1/4 right-0 flex items-center gap-2 bg-ink-surface/90 border border-soft rounded-xl px-3.5 py-2.5 shadow-xl"
          >
            <span className="p-1.5 rounded-lg bg-accent-cyan/10 text-accent-cyan"><Braces size={14} /></span>
            <p className="text-xs text-ink-text font-semibold">Full Stack</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
