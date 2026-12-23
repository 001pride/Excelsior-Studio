export type Pillar = { id: string; letter: string; title: string; summary: string; services: string[] };

export const pillars: Pillar[] = [
  { id: 'digital-presence', letter: 'A', title: 'Digital Presence & Infrastructure', summary: 'Build a professional digital foundation.',
    services: ['Business website development', 'Landing pages and web applications', 'Mobile app development', 'E-commerce solutions', 'SEO-friendly website architecture', 'Hosting, domains and maintenance', 'Website integrations'] },
  { id: 'branding-content', letter: 'B', title: 'Branding, Content & Creative', summary: 'Build a recognizable brand and communicate effectively.',
    services: ['Visual identity development', 'Graphic design', 'Social media content', 'Promotional videos and motion graphics', 'Content strategy', 'Copywriting'] },
  { id: 'marketing', letter: 'C', title: 'Marketing & Customer Acquisition', summary: 'Attract relevant audiences and convert interest into opportunities.',
    services: ['Search engine optimization', 'Content marketing', 'Social media management', 'Digital advertising', 'Lead generation', 'Conversion optimization'] },
  { id: 'systems', letter: 'D', title: 'Business Systems & Automation', summary: 'Improve the way your business operates.',
    services: ['Customer relationship management systems', 'Customer and lead management', 'Booking and appointment systems', 'Order management', 'Business process automation', 'Custom web applications and dashboards'] },
];

export type Area = { id: string; title: string; intro: string; services: string[]; problem: string; value: string; enquiry: string };

export const serviceGroups: { pillar: string; pillarId: string; areas: Area[] }[] = [
  { pillar: 'Digital Presence & Infrastructure', pillarId: 'digital-presence', areas: [
    { id: 'web-development', title: 'Website Development & Digital Infrastructure', enquiry: 'Website development',
      intro: 'A dependable home for your business online, built to be found, understood and used.',
      services: ['Business websites', 'Landing pages', 'Web applications', 'E-commerce', 'Hosting', 'Maintenance', 'Integrations'],
      problem: 'Customers cannot find clear, trustworthy information about your business, or cannot act on it when they do.',
      value: 'A credible place to send every prospect, with clear ways to enquire, book or buy.' },
    { id: 'mobile-apps', title: 'Mobile App Development', enquiry: 'Mobile app development',
      intro: 'Apps for businesses whose customers or staff need to get things done from their phones.',
      services: ['Customer-facing apps', 'Internal business apps', 'Booking and ordering apps', 'App design and prototyping', 'Backend and API integration', 'Maintenance and updates'],
      problem: 'Customers or staff repeat the same tasks often, and a website or chat thread makes them slower than they should be.',
      value: 'A focused app for those tasks, scoped and quoted after we understand who will use it and how.' },
  ] },
  { pillar: 'Branding, Content & Creative', pillarId: 'branding-content', areas: [
    { id: 'branding', title: 'Branding & Creative Development', enquiry: 'Branding and creative',
      intro: 'A consistent look and voice, so people recognize your business and understand what it offers.',
      services: ['Brand identity', 'Graphic design', 'Promotional videos', 'Social content', 'Visual communication', 'Copywriting'],
      problem: 'Your brand looks different everywhere and does not communicate the quality of your work.',
      value: 'Materials that look like they belong to one business and explain its value plainly.' },
    { id: 'social-content', title: 'Social Media & Content Marketing', enquiry: 'Social media and content',
      intro: 'Planned, consistent publishing that gives people a reason to pay attention.',
      services: ['Social media strategy', 'Social media management', 'SEO content', 'Publishing and scheduling', 'Content calendars', 'Performance monitoring'],
      problem: 'Posting happens when there is time, with no plan and little to show for it.',
      value: 'A steady content calendar, professional posts and regular reporting on what is working.' },
  ] },
  { pillar: 'Marketing & Customer Acquisition', pillarId: 'marketing', areas: [
    { id: 'customer-acquisition', title: 'Marketing & Customer Acquisition', enquiry: 'Marketing and customer acquisition',
      intro: 'Reaching the people likely to need you, and making it easy for them to get in touch.',
      services: ['Search engine optimization', 'Paid campaigns', 'Lead generation', 'Marketing funnels', 'Landing pages', 'Conversion optimization'],
      problem: 'New business depends on referrals, so enquiries are hard to predict.',
      value: 'A trackable path from first visit to enquiry, which can be measured and improved.' },
  ] },
  { pillar: 'Business Systems & Automation', pillarId: 'systems', areas: [
    { id: 'automation', title: 'Business Systems & Automation', enquiry: 'Business systems and automation',
      intro: 'Tools that keep customers, orders and follow-ups in one place.',
      services: ['CRM implementation', 'Booking systems', 'Order management', 'Automated workflows', 'Dashboards', 'Custom software'],
      problem: 'Enquiries, bookings and customer records are spread across chats, notebooks and memory.',
      value: 'Less repetitive work, fewer missed follow-ups and a clearer view of daily activity.' },
  ] },
];

export const serviceOptions = serviceGroups.flatMap((g) => g.areas.map((a) => a.enquiry)).concat('Not sure yet');
