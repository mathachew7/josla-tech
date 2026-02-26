import { NavLink } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { useSiteContent } from '../content/siteContent';

export default function Footer() {
  const { company, legalNav, mainNav } = useSiteContent();

  return (
    <footer className="mt-20 border-t border-brandLine bg-white/80 backdrop-blur-sm">
      <div className="container-main grid gap-8 py-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-brandMuted">
            Josla Tech builds software products, cloud systems, and AI-enabled platforms for teams scaling digital operations.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-brandInk">
            <span className="chip">Call: {company.phone}</span>
            <span className="chip">Email: {company.email}</span>
            <span className="chip">{company.headquarters}</span>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brandMuted">Company</p>
            <div className="mt-3 grid gap-2 text-sm">
              {mainNav.map((item) => (
                <NavLink key={item.path} to={item.path} className="footer-link">
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brandMuted">Legal</p>
            <div className="mt-3 grid gap-2 text-sm">
              {legalNav.map((item) => (
                <NavLink key={item.path} to={item.path} className="footer-link">
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-brandLine/70 py-4">
        <div className="container-main flex flex-wrap items-center justify-between gap-2 text-xs text-brandMuted">
          <p>© {new Date().getFullYear()} Josla Tech LLC. All rights reserved.</p>
          <p>{company.availability}</p>
        </div>
      </div>
    </footer>
  );
}
