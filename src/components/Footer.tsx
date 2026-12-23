import { Link } from 'react-router-dom';
import Logo from './Logo';
import ContactChannels from './ContactChannels';
import { navLinks } from './Navbar';
import { serviceGroups } from '../data/services';
import { site } from '../config';

export default function Footer() {
  return (
    <footer className="on-dark border-t border-white/10 bg-ink text-sky">
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.3fr_1.2fr]">
        <div>
          <div className="text-white"><Logo /></div>
          <p className="mt-4 text-white">{site.tagline}</p>
          <p className="mt-3 text-[0.95rem]">A digital growth, creative and business technology agency. {site.philosophy}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-lg font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-2">{navLinks.map(([to, l]) => <li key={to}><Link className="hover:text-white" to={to}>{l}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="text-lg font-semibold text-white">Services</h2>
          <ul className="mt-4 space-y-2">
            {serviceGroups.flatMap((g) => g.areas).map((a) => <li key={a.id}><Link className="hover:text-white" to={`/services#${a.id}`}>{a.title}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="text-lg font-semibold text-white">Contact</h2>
          <div className="mt-4"><ContactChannels /></div>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-4 border-t border-white/10 py-6 text-sm">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="flex gap-5"><Link className="hover:text-white" to="/privacy">Privacy Policy</Link><Link className="hover:text-white" to="/terms">Terms of Service</Link></p>
      </div>
    </footer>
  );
}
