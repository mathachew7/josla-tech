import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSiteContent } from '../content/siteContent';

export default function Header() {
  const { mainNav } = useSiteContent();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`container-main mt-4 rounded-2xl border px-4 py-3 transition-all md:px-6 ${scrolled ? 'header-glass shadow-soft' : 'header-soft'}`}>
        <div className="flex items-center justify-between gap-4">
          <BrandLogo />

          <nav className="hidden items-center gap-2 xl:flex">
            {mainNav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-pill ${isActive ? 'nav-pill-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <NavLink to="/contact" className="btn-main hidden sm:inline-flex">
              Start Project
            </NavLink>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brandLine bg-white text-brandInk xl:hidden"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className={`xl:hidden ${menuOpen ? 'mt-4 block' : 'hidden'}`}>
          <div className="rounded-xl border border-brandLine bg-white p-3">
            <nav className="grid gap-2">
              {mainNav.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium text-brandInk transition ${isActive ? 'bg-brandPrimary text-white' : 'bg-white hover:bg-brandSoft'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
