import { Link } from 'react-router-dom';
import HeroVisual from '../components/HeroVisual';
import { CTASection, SectionHeading } from '../components/ui';
import { pillars } from '../data/services';
import { packages } from '../data/packages';

const challenges = [
  ['Limited Digital Visibility', 'Potential customers struggle to discover your business online.', 'Websites and search optimization', '/services#web-development'],
  ['Weak Digital Presence', 'Your brand does not communicate its value effectively.', 'Branding and creative development', '/services#branding'],
  ['Inconsistent Customer Acquisition', 'You rely heavily on referrals without a consistent digital acquisition strategy.', 'Marketing and customer acquisition', '/services#customer-acquisition'],
  ['Inefficient Business Operations', 'Manual processes make managing customers, enquiries and everyday activities unnecessarily difficult.', 'Business systems and automation', '/services#automation'],
];
const steps = [
  ['Discover', 'Understand the business, its goals and challenges.'],
  ['Assess', 'Evaluate its existing digital presence and processes.'],
  ['Strategize', 'Develop an appropriate roadmap.'],
  ['Build', 'Implement the required digital solutions.'],
  ['Grow', 'Execute ongoing marketing and optimization.'],
  ['Improve', 'Monitor performance and identify new opportunities.'],
];
const reasons = [
  ['Integrated capabilities', 'Design, technology and marketing under one roof.'],
  ['Business-first thinking', 'We start with your goals, then choose the tools.'],
  ['Tailored solutions', 'Built around what your business actually needs.'],
  ['Professional execution', 'Careful work, checked before it reaches you.'],
  ['Long-term partnership', 'We stay involved as your business develops.'],
  ['Measurable progress', 'We agree what to track and report on it.'],
  ['Continuous improvement', 'What we learn shapes what we do next.'],
];

export default function Home() {
  return (
    <>
      <section className="spotlight on-dark bg-ink text-white">
        <div className="wrap grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 font-semibold text-gold">Bringing Your Business Into the Digital Spotlight.</p>
            <h1 className="text-[2.6rem] font-bold sm:text-6xl">Your Business Deserves More Than Just an Online Presence.</h1>
            <p className="mt-6 max-w-xl text-lg text-sky">We combine digital infrastructure, creative strategy and business technology to help your business become more visible, attract opportunities and grow with confidence.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold">Start a Project</Link>
              <Link to="/services" className="btn-ghost-dark">Explore Our Services</Link>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <h2 className="text-3xl font-bold sm:text-5xl">More Than a Digital Agency. Your Growth Partner.</h2>
          <div className="space-y-5 text-lg text-slate">
            <p>Today's businesses need more than isolated digital services. They need a connected approach to visibility, customer acquisition, brand communication and operational efficiency.</p>
            <p>At Excelsior Studio, we bring these capabilities together to help businesses build stronger digital foundations and create meaningful opportunities for growth.</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHeading title="What's Holding Your Business Back?">We work with beauty and fashion businesses, professional service providers, startups and growing SMEs facing challenges like these.</SectionHeading>
          <ul className="mt-12 border-t border-mist">
            {challenges.map(([title, text, fix, to]) => (
              <li key={title} className="grid gap-3 border-b border-mist py-7 md:grid-cols-[1fr_1.3fr_1fr] md:items-center md:gap-8">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-slate">{text}</p>
                <Link to={to} className="link md:justify-self-end md:text-right">{fix}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading title="Everything Your Business Needs to Grow Digitally." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {pillars.map((p, i) => (
              <article key={p.id} className={`flex flex-col rounded-xl p-7 sm:p-9 ${['bg-ink text-white on-dark', 'bg-[#FDF0CF]', 'bg-[#DFE6FC]', 'bg-white border border-mist'][i]}`}>
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className={`mt-2 ${i === 0 ? 'text-sky' : 'text-slate'}`}>{p.summary}</p>
                <ul className={`mt-6 mb-8 divide-y ${i === 0 ? 'divide-white/15' : 'divide-ink/10'}`}>
                  {p.services.map((s) => <li key={s} className="py-2 text-[0.98rem]">{s}</li>)}
                </ul>
                <Link to={`/services#${p.id}`} className={`mt-auto self-start font-semibold underline underline-offset-4 ${i === 0 ? 'text-gold' : 'text-cobalt-dark'}`}>
                  Explore Services<span className="sr-only">: {p.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-dark bg-ink text-white">
        <div className="wrap">
          <SectionHeading title="A Strategic Approach to Digital Growth." dark />
          <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-gold/60 pt-4">
                <span className="font-display text-gold" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-1 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[0.95rem] text-sky">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHeading title="The Right Starting Point for Your Business.">Pricing is provided after a consultation, once we understand what you need.</SectionHeading>
          <div className="mt-12 grid items-end gap-5 md:grid-cols-3">
            {packages.map((p, i) => (
              <article key={p.id} className={`border-t-4 border-cobalt bg-paper p-6 ${['md:min-h-64', 'md:min-h-72', 'md:min-h-80'][i]} flex flex-col`}>
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="mt-2 font-semibold">{p.positioning}</p>
                <p className="mt-3 text-slate">{p.ideal}</p>
                <Link to={`/solutions#${p.id}`} className="link mt-auto pt-6">View package<span className="sr-only">: {p.name}</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading title="Why Businesses Choose Excelsior." />
            <Link to="/portfolio" className="btn-outline mt-8">View Our Work</Link>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {reasons.map(([t, d]) => (
              <div key={t} className="border-t border-ink/15 py-5">
                <dt className="font-display text-lg font-bold">{t}</dt>
                <dd className="mt-1 text-slate">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CTASection title="Ready to Take Your Business Further?" text="Let's identify the opportunities, solve the challenges and build the digital capabilities your business needs to move forward." />
    </>
  );
}
