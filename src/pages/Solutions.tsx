import { Link } from 'react-router-dom';
import { CTASection, PageHeader, SectionHeading, TickList } from '../components/ui';
import { addOns, packages } from '../data/packages';

export default function Solutions() {
  return (
    <>
      <PageHeader title="Choose How Far You Want to Go.">
        <p>Businesses are at different levels of digital maturity, so we offer different starting points. Pricing is provided after a consultation.</p>
      </PageHeader>
      <section className="section">
        <div className="wrap grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <article key={p.id} id={p.id} className="flex flex-col border-t-4 border-cobalt bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-bold">{p.name}</h2>
              <p className="mt-2 text-lg font-semibold">{p.positioning}</p>
              <p className="mt-3 text-slate"><strong className="text-ink">Ideal for:</strong> {p.ideal}</p>
              <h3 className="mt-6 mb-3 text-lg font-bold">What you get</h3>
              <TickList items={p.deliverables} className="text-[0.98rem]" />
              <div className="mt-6 border-t border-mist pt-5">
                <h3 className="text-lg font-bold">How we work together</h3>
                <p className="mt-2 text-slate">{p.model}</p>
                {p.note && <p className="mt-3 text-[0.95rem] text-slate">{p.note}</p>}
              </div>
              <div className="mt-auto pt-7"><Link className="btn-primary w-full" to={`/contact?package=${p.id}`}>Request a Consultation<span className="sr-only">: {p.name}</span></Link></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHeading title="How content production works">Good content needs both professional production and real material from your business.</SectionHeading>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div className="rounded-lg bg-[#DFE6FC] p-7">
              <h3 className="mb-4 text-xl font-bold">We are responsible for</h3>
              <TickList items={['Content planning', 'Creative direction', 'Graphic design', 'Video editing and post-production', 'Captions and copywriting', 'Publishing and scheduling', 'Content quality assurance']} />
            </div>
            <div className="rounded-lg bg-[#FDF0CF] p-7">
              <h3 className="mb-4 text-xl font-bold">You supply authentic photos and video of</h3>
              <TickList items={['Your actual business premises', 'Your products', 'Your staff', 'Services being performed', 'Behind-the-scenes activities', 'Customer experiences, with appropriate permission']} />
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-slate">Where professional photography or videography is needed, we can coordinate you with an external professional. This is quoted separately unless your agreement expressly includes it.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="Add-on services">Quoted independently, and added to any package or bought on their own.</SectionHeading>
            <TickList items={addOns} className="mt-8" />
          </div>
          <aside aria-labelledby="perf" className="self-start border-l-4 border-gold bg-white p-7">
            <h2 id="perf" className="text-2xl font-bold">About results</h2>
            <p className="mt-4">Excelsior Studio is committed to delivering quality content, strategic execution and continuous optimization. However, specific engagement figures, follower growth, search rankings, enquiries or sales cannot be guaranteed because they depend on several factors beyond our direct control.</p>
            <p className="mt-4 text-slate">We focus on professional execution, consistency, relevant strategy, performance monitoring and continuous improvement.</p>
          </aside>
        </div>
      </section>
      <CTASection title="Not Sure Which Solution Fits Your Business? Let's Talk." text="Describe where your business is today and we will recommend a starting point." />
    </>
  );
}
