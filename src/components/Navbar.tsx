import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export const navLinks = [
  ['/', 'Home'], ['/services', 'Services'], ['/solutions', 'Solutions'],
  ['/portfolio', 'Portfolio'], ['/about', 'About'], ['/contact', 'Contact'],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="on-dark sticky top-0 z-40 border-b border-white/10 bg-ink text-white">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link to="/" aria-label="Excelsior Studio home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navLinks.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) =>
              `border-b-2 py-1 text-[0.95rem] ${isActive ? 'border-gold text-white' : 'border-transparent text-sky hover:text-white'}`}>
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-gold !min-h-10 !px-4 !py-2 !text-[0.95rem]">Let's Discuss Your Project</Link>
        </nav>
        <button type="button" className="-mr-2 p-2 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 lg:hidden">
          <div className="wrap flex flex-col py-4">
            {navLinks.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
                className={({ isActive }) => `py-3 text-lg ${isActive ? 'text-gold' : 'text-white'}`}>{label}</NavLink>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-gold mt-3">Let's Discuss Your Project</Link>
          </div>
        </nav>
      )}
    </div>
  );
}
