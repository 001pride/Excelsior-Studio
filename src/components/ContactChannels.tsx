import { Mail, MessageCircle } from 'lucide-react';
import { site, whatsappLink } from '../config';

const Placeholder = ({ children }: { children: string }) => (
  <span className="inline-block rounded border border-dashed border-current px-2 py-0.5 text-sm opacity-80">{children}</span>
);

export default function ContactChannels() {
  return (
    <ul className="space-y-3">
      <li className="flex items-center gap-3">
        <Mail aria-hidden="true" className="h-5 w-5 shrink-0" />
        {site.email ? <a className="break-all underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a> : <Placeholder>[Email address to be added]</Placeholder>}
      </li>
      <li className="flex items-center gap-3">
        <MessageCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
        {whatsappLink ? <a className="underline underline-offset-4" href={whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp{site.whatsapp === '237687137591' && ': +237 687 137 591'}</a> : <Placeholder>[WhatsApp number to be added]</Placeholder>}
      </li>
      <li className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
        {site.socials.map((s) => s.url
          ? <a key={s.label} className="underline underline-offset-4" href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
          : <Placeholder key={s.label}>{`[${s.label} link]`}</Placeholder>)}
      </li>
    </ul>
  );
}
