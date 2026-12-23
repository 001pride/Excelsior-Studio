import { Link, useParams } from 'react-router-dom';
import ProjectPreview from '../components/ProjectPreview';
import { CTASection, PageHeader, TickList } from '../components/ui';
import { projects } from '../data/projects';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  return (
    <>
      <PageHeader title={p.title}>
        {p.isDemo && <p className="mb-3"><span className="rounded bg-gold px-2 py-1 text-base font-semibold text-ink">Demonstration project, not client work</span></p>}
        <p>{p.business}. {p.overview}</p>
      </PageHeader>
      <article className="wrap section grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-10">
          <ProjectPreview kind={p.preview} label={`Interface concept: ${p.title}`} />
          <div><h2 className="text-2xl font-bold">Challenge</h2><p className="mt-3 text-slate">{p.challenge}</p></div>
          <div><h2 className="text-2xl font-bold">Proposed solution</h2><p className="mt-3 text-slate">{p.solution}</p></div>
          {p.samples.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl font-bold">{s.heading}</h2>
              <ul className="mt-4 space-y-3">
                {s.items.map((i) => <li key={i.title} className="rounded-lg border border-mist bg-white p-5"><h3 className="text-lg font-bold">{i.title}</h3><p className="mt-1 text-slate">{i.text}</p></li>)}
              </ul>
            </div>
          ))}
        </div>
        <aside className="self-start rounded-lg border border-mist bg-white p-7 lg:sticky lg:top-28">
          <h2 className="mb-3 text-xl font-bold">{p.isDemo ? 'Services shown' : 'Services delivered'}</h2>
          <TickList items={p.services} />
          <h2 className="mt-7 mb-3 text-xl font-bold">{p.isDemo ? 'Suggested technologies' : 'Technologies used'}</h2>
          <TickList items={p.technologies} />
          <Link to="/portfolio" className="link mt-7 inline-block">Back to all projects</Link>
        </aside>
      </article>
      <CTASection title="Want something like this for your business?" text="We will shape it around how you actually work." />
    </>
  );
}
