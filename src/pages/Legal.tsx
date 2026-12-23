import type { ReactNode } from 'react';
import { PageHeader } from '../components/ui';
import { site } from '../config';

const contact = site.email || '[email address to be added]';

function Doc({ title, note, sections }: { title: string; note: string; sections: [string, ReactNode][] }) {
  return (
    <>
      <PageHeader title={title}><p>{note}</p></PageHeader>
      <div className="wrap section">
        <div className="max-w-3xl space-y-8">
          {sections.map(([h, b]) => <section key={h}><h2 className="text-2xl font-bold">{h}</h2><p className="mt-3 text-slate">{b}</p></section>)}
        </div>
      </div>
    </>
  );
}

export const Privacy = () => <Doc title="Privacy Policy" note="Draft, to be updated. Effective date: [date to be added]." sections={[
  ['Who we are', <>{site.name} ([registered business name and address to be added]) is responsible for the personal information collected through this website.</>],
  ['What we collect', 'What you enter in the enquiry form: name, business name, email address, phone or WhatsApp number, business category, services of interest, project description, budget range and preferred contact method.'],
  ['Why we collect it', 'To respond to your enquiry, prepare proposals and keep a record of our discussions. We do this with your consent, and we do not sell your information.'],
  ['Who processes it', <>Our form delivery and hosting providers process the information on our behalf: [provider names to be added]. These providers may store data outside Cameroon.{site.gaId && ' We also use Google Analytics, which sets cookies to measure how the site is used.'} If you contact us through WhatsApp or social media, those services apply their own policies.</>],
  ['How long we keep it', 'Enquiries that do not lead to work are deleted after [retention period to be added]. Client records are kept as long as the engagement and legal obligations require.'],
  ['Your rights', <>You may ask to see, correct or delete your information, object to its use or withdraw consent. Write to {contact}. Cameroon's Law No. 2024/017 of 23 December 2024 on personal data protection may give you further rights.</>],
]} />;

export const Terms = () => <Doc title="Terms of Service" note="Effective 23 December 2026." sections={[
  ['About these terms', <>These terms apply to this website and, in general, to services from {site.name}. Each engagement also has a written proposal or agreement. Where the two differ, the written agreement applies.</>],
  ['Using this website', 'The content here is general information. Do not misuse the site, attempt to disrupt it or send unlawful or automated submissions.'],
  ['Quotations and agreement', 'Nothing on this website is a binding offer. Scope, deliverables, price, timeline and payment schedule are set out in a written quotation. Work begins once you approve it in writing and make any payment due at the start.'],
  ['Payments', 'You pay according to the agreed schedule. Recurring services are billed in advance. We may pause work while a payment is overdue.'],
  ['Third-party costs', 'Unless your agreement says otherwise, domains, hosting renewals, advertising budgets, app store fees, premium software and plugins, and professional photography or videography are charged separately.'],
  ['Revisions and changes', 'Each agreement states the revisions included. Further revisions, new features, redesigns and additional content are quoted separately.'],
  ['Your responsibilities', 'You provide accurate information, the materials and account access we need, and timely feedback and approvals. Use delegated access rather than sharing passwords where possible. Late materials or approvals may move the timeline.'],
  ['Content production', 'We handle planning, creative direction, design, editing, copywriting, publishing and quality assurance as agreed. You supply authentic photographs and video of your business where required. You confirm that you have the right to use what you send, including permission from identifiable people.'],
  ['Approvals', 'Where your approval is part of the process, you are responsible for checking facts, prices, offers and claims about your business before publication.'],
  ['Results', 'We are committed to quality work and continuous improvement. We do not guarantee engagement figures, follower growth, search rankings, enquiries or sales, because they depend on factors beyond our direct control.'],
  ['Ownership', 'Once paid for in full, the final deliverables made specifically for you are yours to use, as set out in your agreement. We keep ownership of our pre-existing tools, templates, code libraries and working methods. Third-party items remain subject to their own licences. Website text and design here belong to Excelsior Studio.'],
  ['Portfolio use', 'We will ask your permission before showing your project or naming you as a client. Demonstration projects on this site do not represent real clients or results.'],
  ['Confidentiality', 'Each side keeps the other\'s private business information confidential and uses it only for the engagement, unless the law requires disclosure.'],
  ['Third-party platforms', 'Social networks, app stores, hosting providers and advertising platforms set their own rules. We are not responsible for their outages, policy changes or account decisions.'],
  ['Cancellation', 'Either side may end an engagement by written notice, on the terms in the agreement. You pay for work completed and costs already committed up to that point.'],
  ['Liability', 'As far as the law allows, we are not liable for indirect or consequential losses, and our total liability for an engagement is limited to the fees you paid us for it.'],
  ['Governing law and contact', <>These terms are governed by the laws of Cameroon. We will first try to settle any disagreement by discussion. Write to {contact}.</>],
]} />;
