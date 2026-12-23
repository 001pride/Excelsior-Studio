# Excelsior Studio website

React, TypeScript, Vite and Tailwind CSS. Pages are pre-rendered to static HTML at build time.

## Run it
Needs Node 22 or newer.

    npm install
    cp .env.example .env     # then fill it in
    npm run dev              # local development
    npm run build            # output in dist/

## Go live on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, import the repository (framework preset: Vite; build command `npm run build`; output `dist`).
3. Add the variables from `.env.example` under the project's environment variables.
4. Deploy, add your domain, set `VITE_SITE_URL` to it, then redeploy. HTTPS is automatic.

Variables are read at build time, so redeploy after changing any of them.

## Switch on the enquiry form
Until `VITE_FORM_ENDPOINT` is set, the send button is disabled and the page says setup is required.

- **Web3Forms:** get an access key for your email address. Set the endpoint to `https://api.web3forms.com/submit` and `VITE_FORM_ACCESS_KEY` to the key.
- **Formspree:** create a form and set the endpoint to its URL. Leave the access key empty.

Then send a real test enquiry and confirm it reaches your inbox. In the service's dashboard, turn on its spam filtering:
the site's own honeypot and timing checks run in the browser and will not stop a determined bot.

## Before launch
- [ ] Contact email, WhatsApp number and social links set
- [ ] Form tested with a real submission
- [ ] `VITE_SITE_URL` set (creates the sitemap, canonical links and social preview tags)
- [ ] Privacy Policy and Terms reviewed, and every `[... to be added]` filled in (`src/pages/Legal.tsx`)
- [ ] Data protection obligations under Cameroon Law No. 2024/017 checked with a qualified person
- [ ] Sitemap submitted in Google Search Console (verification token: `VITE_GSC_VERIFICATION`)
- [ ] Checked on a real phone, and in Safari and Firefox
- [ ] If enabling `VITE_GA_ID`, decide whether you need a cookie consent notice

## Editing content
| What | Where |
| --- | --- |
| Services | `src/data/services.ts` |
| Packages and add-ons | `src/data/packages.ts` |
| Portfolio projects | `src/data/projects.ts` (add an entry; its page, title and sitemap line are generated) |
| Page titles and descriptions | `src/lib/seo.ts` |
| Form budget ranges and business categories | `src/components/ContactForm.tsx` |
| Colours and fonts | `src/styles/index.css` |

The logo, favicon and `public/og.png` are simple placeholders until you have a final logo.
