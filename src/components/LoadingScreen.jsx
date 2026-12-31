import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ink transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-violet opacity-90 animate-pulse" />
        </div>
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-ink-muted">
          {profile.shortName} <span className="text-accent-cyan">/</span> Loading
        </p>
      </div>
    </div>
  );
}
