import { Link } from 'react-router-dom';

export default function BrandLogo({ compact = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-3" aria-label="Josla Tech home">
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-mark-text">JT</span>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold text-brandInk md:text-xl">Josla Tech</span>
          <span className="text-[11px] uppercase tracking-[0.22em] text-brandMuted">Software Engineering</span>
        </span>
      )}
    </Link>
  );
}
