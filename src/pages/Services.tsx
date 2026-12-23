import { Link } from 'react-router-dom';
import { CTASection, PageHeader, TickList } from '../components/ui';
import { serviceGroups } from '../data/services';

export default function Services() {
  return (
    <>
      <PageHeader title="Digital Solutions. Practical Business Impact.">
        <p>We bring together the creative, technological and strategic capabilities businesses need to establish their presence, strengthen their brands, reach customers and improve operations.</p>
        <p className="mt-4 text-white">Buy any service on its own, or combine several into a broader engagement.</p>
      </PageHeader>
      <nav aria-label="Service pillars" className="border-b border-mist bg-white">
        <ul className="wrap flex flex-wrap gap-x-8 gap-y-2 py-5">
          {serviceGroups.map((g) => <li key={g.pillarId}><a className="link" href={`#${g.pillarId}`}>{g.pillar}</a></li>)}
        </ul>
      </nav>
      {serviceGroups.map((g, i) => (
        <section key={g.pillarId} id={g.pillarId} className={`section ${i % 2 ? 'bg-white' : ''}`}>
          <div className="wrap">
            <h2 className="border-b-2 border-ink pb-4 text-3xl font-bold sm:text-4xl">{g.pillar}</h2>
            {g.areas.map((a) => (
              <article key={a.id} id={a.id} className="grid gap-10 border-b border-mist py-10 last:border-0 last:pb-0 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <h3 className="text-2xl font-bold">{a.title}</h3>
                  <p className="mt-3 text-lg text-slate">{a.intro}</p>
                  <dl className="mt-6 space-y-5">
                    <div><dt className="font-semibold">The problem it addresses</dt><dd className="text-slate">{a.problem}</dd></div>
                    <div><dt className="font-semibold">What you can expect to gain</dt><dd className="text-slate">{a.value}</dd></div>
                  </dl>
                  <Link className="btn-primary mt-8" to={`/contact?service=${encodeURIComponent(a.enquiry)}`}>Discuss Your Project<span className="sr-only">: {a.title}</span></Link>
                </div>
                <div className="self-start rounded-lg border border-mist bg-paper p-6">
                  <h4 className="mb-4 text-lg font-bold">Services included</h4>
                  <TickList items={a.services} />
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
      <CTASection title="Need more than one of these?" text="Tell us what you are working on and we will suggest a sensible combination." />
    </>
  );
}
