import { CTASection, PageHeader, SectionHeading } from '../components/ui';
import { site } from '../config';

const values = [
  ['Integrity', 'We are honest, transparent and accountable, and we make realistic promises.'],
  ['Partnership', 'We work with you, and your goals guide what we do.'],
  ['Innovation', 'We keep looking for better ideas, tools and ways to solve problems.'],
  ['Excellence', 'We hold our design, technical work and service to a high standard.'],
  ['Growth', 'We pursue measurable progress and keep improving.'],
  ['Client commitment', 'We listen, communicate and follow through for the length of the relationship.'],
];

export default function About() {
  return (
    <>
      <PageHeader title="We Believe Every Business Deserves the Opportunity to Grow Digitally.">
        <p>{site.philosophy}</p>
      </PageHeader>
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Our philosophy" />
          <div className="max-w-2xl space-y-5 text-lg text-slate">
            <p>Excelsior Studio was built around the belief that digital transformation should be practical, accessible and aligned with real business needs.</p>
            <p>We combine creativity, technology and strategic thinking to help businesses move beyond simply having an online presence.</p>
            <p>Our ambition is to become a trusted digital extension of the businesses we serve, helping them communicate better, reach more relevant audiences and operate more effectively.</p>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div className="on-dark rounded-xl bg-ink p-8 text-white sm:p-10">
            <h2 className="text-3xl font-bold">Our mission</h2>
            <p className="mt-4 text-lg text-sky">To empower local and international businesses with the creative capabilities, digital infrastructure, strategic marketing and technological solutions they need to remain relevant, competitive and successful in an increasingly connected world.</p>
          </div>
          <div className="rounded-xl bg-[#FDF0CF] p-8 sm:p-10">
            <h2 className="text-3xl font-bold">Our vision</h2>
            <p className="mt-4 text-lg">To become a leading, trusted and indispensable digital growth partner to local and international businesses, recognised for integrity, creativity, innovation and commitment to sustainable digital growth.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Our core values" />
          <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d]) => <div key={t} className="border-t-2 border-ink py-5"><dt className="font-display text-xl font-bold">{t}</dt><dd className="mt-2 text-slate">{d}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">How we partner with clients</h2>
            <p className="mt-4 text-slate">Most relationships begin with a defined project, such as a website or a system. Where it helps, we continue with a monthly arrangement covering content, maintenance, marketing and recommendations, with agreed deliverables.</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">Our commitment to quality and integrity</h2>
            <p className="mt-4 text-slate">We agree the scope before work starts, check our work before you see it and report honestly on what is and is not working. We do not promise results that nobody can control.</p>
          </div>
        </div>
      </section>
      <CTASection title="Let's talk about where your business is heading." text="A consultation is the place to start." label="Request a Consultation" />
    </>
  );
}
