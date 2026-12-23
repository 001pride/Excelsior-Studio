import { projects } from '../data/projects';
import { serviceGroups } from '../data/services';
import { site } from '../config';

export type Meta = { title: string; description: string; noindex?: boolean };

export const routes: Record<string, Meta> = {
  '/': { title: 'Excelsior Studio | Digital Growth, Creative & Technology Agency', description: 'Website development, digital marketing, social media, SEO and business automation to help your business become more visible and grow with confidence.' },
  '/services': { title: 'Web, App, Marketing & Automation Services | Excelsior Studio', description: 'Website and mobile app development, branding, social media management, SEO, lead generation, CRM and business automation, bought individually or combined.' },
  '/solutions': { title: 'Digital Growth Solutions & Packages | Excelsior Studio', description: 'Three starting points: Digital Foundation, Digital Growth and Digital Business Partner. Pricing provided after a consultation.' },
  '/portfolio': { title: 'Portfolio & Demonstration Projects | Excelsior Studio', description: 'Demonstration projects showing how websites, content and business systems can work for beauty, professional service and growing businesses.' },
  '/about': { title: 'About Our Mission, Vision & Values | Excelsior Studio', description: 'Practical, accessible digital transformation aligned with real business needs. Meet the philosophy behind Excelsior Studio.' },
  '/contact': { title: 'Request a Consultation | Excelsior Studio', description: 'Tell us about your business, goals and challenges. We will help identify an appropriate digital solution.' },
  '/privacy': { title: 'Privacy Policy | Excelsior Studio', description: 'How Excelsior Studio handles the information you send us.' },
  '/terms': { title: 'Terms of Service | Excelsior Studio', description: 'Terms that apply to the use of the Excelsior Studio website.' },
  ...Object.fromEntries(projects.map((p) => [`/portfolio/${p.slug}`, {
    title: `${p.title} (${p.isDemo ? 'Demo' : 'Project'}) | Excelsior Studio`, description: p.overview,
  }])),
};

export const notFoundMeta: Meta = { title: 'Page not found | Excelsior Studio', description: 'This page does not exist.', noindex: true };

export const metaFor = (path: string) => routes[path.replace(/(.)\/$/, '$1')] ?? notFoundMeta;

export function jsonLd(path: string) {
  const org = {
    '@context': 'https://schema.org', '@type': 'ProfessionalService', name: site.name, slogan: site.tagline,
    description: routes['/'].description,
    ...(site.url && { url: site.url, image: `${site.url}/og.png` }),
    ...(site.email && { email: site.email }),
    ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
    sameAs: site.socials.map((s) => s.url).filter(Boolean),
  };
  if (path !== '/services') return org;
  return [org, ...serviceGroups.flatMap((g) => g.areas.map((a) => ({
    '@context': 'https://schema.org', '@type': 'Service', name: a.title, description: a.intro, provider: { '@type': 'ProfessionalService', name: site.name },
  })))];
}
