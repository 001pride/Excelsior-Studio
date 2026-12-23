import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function SectionHeading({ title, children, dark }: { title: string; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold sm:text-[2.75rem]">{title}</h2>
      {children && <p className={`mt-4 text-lg ${dark ? 'text-sky' : 'text-slate'}`}>{children}</p>}
    </div>
  );
}

export function PageHeader({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <header className="spotlight on-dark bg-ink text-white">
      <div className="wrap py-20 sm:py-28">
        <h1 className="max-w-3xl text-4xl font-bold sm:text-6xl">{title}</h1>
        <div className="mt-6 max-w-2xl text-lg text-sky">{children}</div>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  );
}

export function CTASection({ title, text, label = "Let's Discuss Your Project", to = '/contact' }: { title: string; text: string; label?: string; to?: string }) {
  return (
    <section className="on-dark bg-ink text-white">
      <div className="wrap section grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <SectionHeading title={title} dark>{text}</SectionHeading>
        <Link to={to} className="btn-gold justify-self-start">{label}</Link>
      </div>
    </section>
  );
}

export function TickList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rotate-45 bg-cobalt" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}
