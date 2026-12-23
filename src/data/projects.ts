export const categories = ['Web Development', 'Branding & Creative', 'Content & Marketing', 'Business Systems'] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string; title: string; business: string; categories: Category[];
  isDemo: boolean; overview: string; challenge: string; solution: string;
  services: string[]; technologies: string[];
  preview: 'salon' | 'consultancy' | 'retail';
  samples: { heading: string; items: { title: string; text: string }[] }[];
};

// To add a project: copy one entry, give it a new slug and set isDemo to false for real client work
// (publish real work only with the client's permission). The new page is generated automatically.
export const projects: Project[] = [
  { slug: 'salon-booking-website', title: 'A salon website with booking', business: 'Beauty & Fashion', preview: 'salon', isDemo: true,
    categories: ['Web Development', 'Branding & Creative', 'Content & Marketing'],
    overview: 'A concept for a salon that wants clients to see its services and request appointments without long message threads.',
    challenge: 'Services and availability are explained one chat at a time, and new clients rely on a friend\u2019s recommendation to know the salon exists.',
    solution: 'A service-led website with a simple booking request, a direct WhatsApp option and a matching set of social posts.',
    services: ['Website development', 'Service presentation', 'Booking and contact integration', 'Social content samples'],
    technologies: ['React', 'Tailwind CSS', 'Form handling', 'WhatsApp link'],
    samples: [
      { heading: 'Sample social captions', items: [
        { title: 'Service spotlight', text: 'Braids that fit your week. See styles, timing and how to request your slot on our website.' },
        { title: 'Behind the scenes', text: 'Clean tools, a set station and time kept for you. This is how every appointment starts.' },
        { title: 'Booking reminder', text: 'Planning for the weekend? Send your request early and we will confirm a time.' } ] },
    ] },
  { slug: 'consultancy-lead-website', title: 'A consultancy website that captures enquiries', business: 'Professional Services', preview: 'consultancy', isDemo: true,
    categories: ['Web Development', 'Content & Marketing'],
    overview: 'A concept for a consultant who needs to explain services clearly and build authority through useful writing.',
    challenge: 'Prospects cannot judge the consultant\u2019s expertise before a call, and enquiries arrive without the details needed to respond well.',
    solution: 'Dedicated service pages, search-oriented articles and a structured enquiry form.',
    services: ['Website development', 'Service pages', 'SEO article examples', 'Enquiry capture'],
    technologies: ['React', 'Structured data', 'Form handling', 'Analytics setup'],
    samples: [
      { heading: 'Sample SEO article outlines', items: [
        { title: 'How to prepare for your first business consultation', text: 'What to bring, what to ask and how to tell whether an adviser understands your situation.' },
        { title: 'When should a small business document its processes?', text: 'Signs that knowledge held in one person\u2019s head is slowing the business down.' } ] },
    ] },
  { slug: 'sme-catalogue-crm', title: 'A catalogue and customer tracker for a growing SME', business: 'Growing SME', preview: 'retail', isDemo: true,
    categories: ['Web Development', 'Business Systems'],
    overview: 'A concept for a business with many products and enquiries that currently live in separate chats.',
    challenge: 'Customers ask for the same product details repeatedly, and follow-ups are easy to forget.',
    solution: 'A browsable catalogue that feeds enquiries into a simple customer pipeline with a next action for each one.',
    services: ['Business website', 'Product and service catalogue', 'Customer enquiry management', 'Basic CRM demonstration'],
    technologies: ['React', 'TypeScript', 'Database', 'Dashboard interface'],
    samples: [
      { heading: 'Sample CRM pipeline (made-up records)', items: [
        { title: 'New enquiry', text: 'Customer A asked about bulk pricing. Next: send a quotation.' },
        { title: 'Quotation sent', text: 'Customer B is reviewing. Next: follow up on Friday.' },
        { title: 'Order confirmed', text: 'Customer C approved. Next: arrange delivery.' } ] },
    ] },
];
