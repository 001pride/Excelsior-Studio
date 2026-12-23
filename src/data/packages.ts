export type Package = { id: string; name: string; positioning: string; ideal: string; deliverables: string[]; model: string; note?: string };

export const packages: Package[] = [
  { id: 'digital-foundation', name: 'Digital Foundation', positioning: 'Establish Your Digital Presence.',
    ideal: 'Startups and small businesses establishing their presence online.',
    deliverables: ['Professionally developed landing page or single-page application', 'Setup of relevant business social media accounts', 'One or two quality SEO-oriented articles or posts', 'Basic SEO implementation', 'Contact and enquiry integration', 'Basic website testing and handover'],
    model: 'Primarily a one-time implementation project. Optional maintenance can be arranged separately.',
    note: 'This package establishes your digital foundation. It is not a full outsourced digital department.' },
  { id: 'digital-growth', name: 'Digital Growth', positioning: 'Build Visibility and Digital Authority.',
    ideal: 'Businesses ready to strengthen their online presence and attract more relevant opportunities.',
    deliverables: ['Professionally developed multi-page business website', 'At least five well-researched SEO articles or posts', 'On-page SEO optimization', 'Technical SEO foundations', 'Relevant social media account optimization', 'Analytics and performance tracking setup', 'Clear customer enquiry pathways', 'Testing, deployment and handover'],
    model: 'One-time implementation, followed by an optional monthly content creation and publishing retainer.' },
  { id: 'digital-business-partner', name: 'Digital Business Partner', positioning: 'Build, Manage and Grow Your Digital Business.',
    ideal: 'Established or ambitious businesses seeking a fuller digital growth and operational partnership.',
    deliverables: ['Full-fledged business website', 'Visual brand identity development where required', 'At least five quality SEO articles or posts', 'Basic CRM implementation where appropriate', 'Relevant customer enquiry and management integrations', 'Analytics and reporting infrastructure', 'Digital content strategy', 'Social media optimization', 'Training and handover'],
    model: 'One-time implementation, followed by a strongly recommended monthly partnership.',
    note: 'The monthly partnership may include content creation, publishing, website maintenance, social media management, SEO development, performance reporting and strategic recommendations.' },
];

export const addOns = ['E-commerce development', 'Advanced CRM implementation', 'Custom web applications', 'Mobile app development', 'Business automation', 'Advertising campaign management', 'Additional SEO content', 'Professional photography and videography coordination', 'Website redesign', 'Ongoing technical support'];
