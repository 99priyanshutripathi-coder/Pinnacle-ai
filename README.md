# PINNACLE AI — public website foundation

Responsive Next.js 15 / React 19 application using TypeScript, CSS and Lucide icons.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build
```bash
npm run build
```

## Implemented in this source build
- Responsive homepage with an interactive layered 3D CSS mountain scene, pointer parallax, service ecosystem, process, industries, concept-work disclosure and contact CTA.
- Shared header/footer with responsive mobile navigation and services mega menu.
- Six individual service landing pages with deliverables, process and FAQs.
- Public pages: Services, Solutions, Work, About, Team, Pricing, Careers, Blog, FAQ, Privacy, Terms, Contact, Login and Signup roadmap pages.
- Page metadata, sitemap and robots route.
- Supplied PINNACLE AI logo reused throughout.
- Explicitly avoids fabricated customer metrics, testimonials, prices and case-study results.

## Not yet production-connected
- The hero mountain is a dependency-free layered CSS 3D scene with pointer parallax, not a WebGL / React Three Fiber scene. A full WebGL implementation remains a later enhancement.
- Contact form is deliberately disabled until secure lead storage and notification delivery are configured.
- Login and signup pages are roadmap/holding pages, not real authentication.
- No Supabase Auth, PostgreSQL schema, RLS or Storage configured yet.
- No client portal, employee portal, candidate portal or admin dashboard yet.
- No AI assistant, AI SDK tool calling, email delivery, Razorpay or automation engine connected.
- No verified client testimonials or published client case studies supplied.

## Before launch
1. Replace `https://pinnacleai.example` in metadata, sitemap and robots with the verified domain.
2. Review Privacy and Terms with qualified counsel and align them to actual data practices.
3. Connect the enquiry form to a validated, rate-limited server endpoint and email/CRM.
4. Configure Supabase, auth, database migrations and RLS before adding protected portals.
5. Configure environment secrets only in server-side deployment settings.
6. Run `npm install`, `npm run build`, and test on real mobile devices.

## Added interface routes (prototype stage)
- `/login`, `/signup`, `/forgot-password`
- `/portal/dashboard` — customer workspace interface
- `/admin/dashboard` — admin workspace interface
- Floating PINNACLE AI website guide on public pages
- Public `/about`, `/work`, `/contact` pages

### Important implementation boundary
The login/signup screens, customer/admin dashboards and assistant are interface prototypes. They are not authenticated, tenant-isolated, database-connected or AI-model-backed. Dashboard values are illustrative. Do not expose these prototype dashboard routes to real customers or use them for real business records until Supabase Auth, role checks, database policies, server-side APIs and real data are implemented and tested. The website assistant uses a small local scripted FAQ response set and has no access to customer data.
