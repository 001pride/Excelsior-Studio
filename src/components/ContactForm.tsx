import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { serviceOptions } from '../data/services';
import { packages } from '../data/packages';
import { site, whatsappLink } from '../config';

const businessCategories = ['Beauty or fashion', 'Professional services', 'Retail or e-commerce', 'Food and hospitality', 'Startup', 'Other SME', 'Other'];
const budgets = ['Prefer not to say', 'Under 100,000 XAF', '100,000 to 300,000 XAF', '300,000 to 750,000 XAF', 'Over 750,000 XAF', 'I will quote in another currency'];

type Errors = Record<string, string>;

export default function ContactForm() {
  const [params] = useSearchParams();
  const [services, setServices] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const opened = useRef(Date.now());
  const statusRef = useRef<HTMLDivElement>(null);
  const configured = Boolean(site.formEndpoint);

  // Preselect from links such as /contact?service=... (runs after hydration)
  useEffect(() => {
    const s = params.get('service');
    if (s && serviceOptions.includes(s)) setServices([s]);
    const p = packages.find((x) => x.id === params.get('package'));
    if (p) setDescription(`I am interested in the ${p.name} package. `);
    opened.current = Date.now();
  }, [params]);

  useEffect(() => { if (status === 'success' || status === 'error') statusRef.current?.focus(); }, [status]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? '').trim();

    const next: Errors = {};
    if (get('name').length < 2) next.name = 'Enter your full name.';
    if (get('business').length < 2) next.business = 'Enter your business name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get('email'))) next.email = 'Enter an email address like name@example.com.';
    if (!/^\+?[\d\s().-]{8,20}$/.test(get('phone'))) next.phone = 'Enter a phone or WhatsApp number with at least 8 digits.';
    if (!get('category')) next.category = 'Choose a business category.';
    if (!services.length) next.services = 'Choose at least one service, or "Not sure yet".';
    if (get('description').length < 20) next.description = 'Tell us a little more (at least 20 characters).';
    if (!data.get('consent')) next.consent = 'Tick the box so we can use these details to reply.';
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }

    // Spam checks: hidden honeypot field, and submissions faster than a person could type
    if (get('botcheck') || Date.now() - opened.current < 3000) { setStatus('error'); return; }
    if (!configured) return;

    setStatus('sending');
    const payload = {
      ...(site.formKey && { access_key: site.formKey }),
      subject: `Website enquiry from ${get('business')}`,
      name: get('name'), business_name: get('business'), email: get('email'), phone: get('phone'),
      business_category: get('category'), services: services.join(', '), description: get('description'),
      budget: get('budget'), preferred_contact: get('preferred'),
    };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(site.formEndpoint, { method: 'POST', signal: controller.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.success === false) throw new Error('rejected');
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  }

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-lg border-2 border-[#1F7A4F] bg-white p-8">
        <h2 className="text-2xl font-bold">Your enquiry has been sent</h2>
        <p className="mt-3 text-slate">We will reply using the contact method you chose.</p>
        <button type="button" className="btn-outline mt-6" onClick={() => { setStatus('idle'); setServices([]); setDescription(''); opened.current = Date.now(); }}>Send another enquiry</button>
      </div>
    );
  }

  const a11y = (k: string) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `${k}-error` : undefined });
  const err = (k: string) => errors[k] && <p id={`${k}-error`} className="mt-1 text-sm font-medium text-[#B3261E]">{errors[k]}</p>;
  const input = (name: string, label: string, type: string, autoComplete: string, max = 120) => (
    <label className="block font-semibold">{label}
      <input className="field font-normal" name={name} type={type} autoComplete={autoComplete} maxLength={max} {...a11y(name)} />
      {err(name)}
    </label>
  );

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      {!configured && (
        <p role="note" className="rounded-md border-2 border-dashed border-[#9A6B00] bg-[#FFF6DF] p-4 text-[0.95rem]">
          <strong>Form setup still required.</strong> This form is not connected to an inbox yet, so it cannot send. Set <code>VITE_FORM_ENDPOINT</code> to switch it on.
          {whatsappLink && <> In the meantime, <a className="link" href={whatsappLink}>message us on WhatsApp</a>.</>}
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        {input('name', 'Full name', 'text', 'name')}
        {input('business', 'Business name', 'text', 'organization')}
        {input('email', 'Email address', 'email', 'email')}
        {input('phone', 'Phone or WhatsApp number', 'tel', 'tel', 20)}
      </div>
      <label className="block font-semibold">Business category
        <select className="field font-normal" name="category" defaultValue="" {...a11y('category')}>
          <option value="" disabled>Choose one</option>
          {businessCategories.map((c) => <option key={c}>{c}</option>)}
        </select>
        {err('category')}
      </label>
      <fieldset aria-describedby={errors.services ? 'services-error' : undefined}>
        <legend className="font-semibold">Services required (choose any)</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((s) => (
            <label key={s} className="flex cursor-pointer items-center gap-3 rounded-md border border-mist bg-white px-3 py-2.5 text-[0.95rem] has-checked:border-cobalt has-checked:bg-[#EDF1FD]">
              <input type="checkbox" name="services" className="h-4 w-4 accent-cobalt" checked={services.includes(s)}
                onChange={(e) => setServices(e.target.checked ? [...services, s] : services.filter((x) => x !== s))} />
              {s}
            </label>
          ))}
        </div>
        {err('services')}
      </fieldset>
      <label className="block font-semibold">Brief project description
        <textarea className="field font-normal" name="description" rows={5} maxLength={3000} value={description} onChange={(e) => setDescription(e.target.value)} {...a11y('description')} />
        {err('description')}
      </label>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-semibold">Estimated budget (optional)
          <select className="field font-normal" name="budget">{budgets.map((b) => <option key={b}>{b}</option>)}</select>
        </label>
        <label className="block font-semibold">Preferred contact method
          <select className="field font-normal" name="preferred"><option>WhatsApp</option><option>Email</option><option>Phone call</option></select>
        </label>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input name="botcheck" tabIndex={-1} autoComplete="off" /></label></div>
      <div>
        <label className="flex items-start gap-3 text-[0.95rem]">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-cobalt" {...a11y('consent')} />
          <span>I agree that Excelsior Studio may use these details to respond to my enquiry, as described in the <Link className="link" to="/privacy">Privacy Policy</Link>.</span>
        </label>
        {err('consent')}
      </div>
      {status === 'error' && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-md border-2 border-[#B3261E] bg-white p-4">
          <strong>Your enquiry was not sent.</strong> Your answers are still here. Check your connection, wait a few seconds and try again{(site.email || whatsappLink) && ', or contact us directly'}.
        </div>
      )}
      <button type="submit" className="btn-primary w-full disabled:cursor-not-allowed disabled:bg-slate sm:w-auto" disabled={!configured || status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request a Consultation'}
      </button>
    </form>
  );
}
