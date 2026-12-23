import ContactChannels from '../components/ContactChannels';
import ContactForm from '../components/ContactForm';
import { PageHeader } from '../components/ui';

export default function Contact() {
  return (
    <>
      <PageHeader title="Let's Build Something That Moves Your Business Forward.">
        <p>Tell us about your business, your goals and the challenges you want to solve. We'll help identify an appropriate digital solution.</p>
      </PageHeader>
      <div className="wrap section grid gap-14 lg:grid-cols-[1.5fr_1fr]">
        <section aria-label="Enquiry form"><ContactForm /></section>
        <aside className="self-start rounded-lg border border-mist bg-white p-7">
          <h2 className="mb-5 text-2xl font-bold">Contact us directly</h2>
          <ContactChannels />
        </aside>
      </div>
    </>
  );
}
