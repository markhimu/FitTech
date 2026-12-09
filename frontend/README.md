# FitTech Holdings Limited — website front end

Nuxt 4 + Tailwind 4 + GSAP. Static front end only; the Laravel API lives in `../backend` (not built yet).

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public (upload anywhere)
npm run images     # re-optimise photos from raw/ into public/images
```

## Where things are
- `app/data/site.ts` — **all text**, taken from `FITTECH HOLDINGS LIMITED.docx`. Edit copy here.
- `app/pages/` — Home, About, Products, Product Development, Sourcing, Sustainability, Contact.
- `app/components/` — header (top bar, mega menu, mobile drawer), footer, hero slider, quote form, etc.
- `app/plugins/motion.ts` — `v-reveal`, `v-split`, `v-parallax`, `v-count` scroll animations (respect reduced-motion).
- `raw/` — original Unsplash photos (free licence). `public/images/` — WebP versions used by `<Pic>`.

## Contact details
Real details (email, phone, WhatsApp, Uttara head-office address) live in `company` in `app/data/site.ts`.
WhatsApp uses the same number as the phone (+880 1642-555550); change `whatsapp` there if it differs.
No social links are shown until real ones are supplied.

## Forms
The quote form opens the visitor's email app with everything prefilled (`app/utils/mailto.ts`).
When the Laravel API exists, replace `submit()` in `app/components/QuoteForm.vue` with a POST to `/api/inquiries`.
