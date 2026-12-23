import { CalendarCheck, Heart, MessageSquare, Search } from 'lucide-react';

/* An illustrative composition: website, search result, social post and enquiry tracker. No real data. */
export default function HeroVisual() {
  return (
    <div role="img" aria-label="Illustration of a business website surrounded by a search result, a social media post and an enquiry tracker" className="relative mx-auto w-full max-w-lg select-none pb-24 pt-6 text-ink">
      <div aria-hidden="true">
        <div className="overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/50">
          <div className="flex items-center gap-1.5 border-b border-mist px-3 py-2.5">
            {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-mist" />)}
            <span className="ml-3 flex items-center gap-1.5 rounded bg-paper px-2 py-0.5 text-[11px] text-slate"><Search className="h-3 w-3" />yourbusiness.com</span>
          </div>
          <div className="p-5 pb-12">
            <p className="font-display text-2xl font-bold leading-tight">Your business,<br />clearly presented.</p>
            <p className="mt-2 max-w-[15rem] text-xs text-slate">What you offer, why it matters and how to reach you.</p>
            <span className="mt-4 inline-block rounded bg-cobalt px-3 py-1.5 text-xs font-semibold text-white">Request a booking</span>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="h-16 rounded-md bg-[#DCE4FB]" /><div className="h-16 rounded-md bg-[#FBEBC6]" /><div className="h-16 rounded-md bg-mist" />
            </div>
          </div>
        </div>
        <div className="absolute -right-1 top-0 w-36 rounded-lg bg-ink-2 p-3 text-white shadow-xl ring-1 ring-white/15 sm:-right-5">
          <div className="grid h-20 place-items-center rounded bg-cobalt font-display text-lg font-bold">New in</div>
          <p className="mt-2 flex items-center gap-3 text-[11px] text-sky"><Heart className="h-3.5 w-3.5" /><MessageSquare className="h-3.5 w-3.5" />Social post</p>
        </div>
        <div className="absolute bottom-0 left-0 w-64 rounded-lg bg-white p-3.5 shadow-2xl shadow-black/50 ring-1 ring-mist sm:-left-6">
          <p className="flex items-center gap-2 text-xs font-bold"><CalendarCheck className="h-4 w-4 text-cobalt" />Enquiry tracker</p>
          {[['Booking request', 'New'], ['Price question', 'Replied'], ['Follow-up', 'Due']].map(([a, b]) => (
            <p key={a} className="mt-2 flex justify-between border-t border-mist pt-2 text-[11px]"><span>{a}</span><span className="rounded bg-paper px-1.5 font-semibold text-slate">{b}</span></p>
          ))}
        </div>
      </div>
    </div>
  );
}
