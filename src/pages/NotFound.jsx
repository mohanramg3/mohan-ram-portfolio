import { Link } from 'react-router-dom';
import { Home, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <span className="inline-flex p-4 rounded-2xl bg-accent-cyan/10 text-accent-cyan mb-6">
          <SearchX size={36} />
        </span>
        <h1 className="text-5xl font-extrabold text-ink-text mb-3">404</h1>
        <p className="text-muted-soft mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-cyan text-ink font-semibold text-sm hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all"
        >
          <Home size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
