const env = import.meta.env;
const val = (v: string | undefined) => (v ?? '').trim();

export const site = {
  name: 'Excelsior Studio',
  tagline: 'Bringing Your Business Into the Digital Spotlight.',
  philosophy: 'Your Digital Arm. Your Growth Partner.',
  descriptor: 'Digital Growth • Creative • Technology',
  url: val(env.VITE_SITE_URL).replace(/\/$/, ''),
  email: val(env.VITE_CONTACT_EMAIL) || 'alxndrthepride@gmail.com',
  whatsapp: (val(env.VITE_WHATSAPP_NUMBER) || '237687137591').replace(/\D/g, ''),
  socials: [
    { label: 'Facebook', url: val(env.VITE_FACEBOOK_URL) },
    { label: 'Instagram', url: val(env.VITE_INSTAGRAM_URL) },
    { label: 'LinkedIn', url: val(env.VITE_LINKEDIN_URL) },
    { label: 'TikTok', url: val(env.VITE_TIKTOK_URL) || 'https://www.tiktok.com/@excelsior0012' },
  ],
  formEndpoint: val(env.VITE_FORM_ENDPOINT),
  formKey: val(env.VITE_FORM_ACCESS_KEY),
  gaId: val(env.VITE_GA_ID),
};

export const whatsappLink = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello Excelsior Studio, I would like to discuss a project.')}`
  : '';
