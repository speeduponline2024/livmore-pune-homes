# Livmore Pune Homes

ROLE
You are a senior web, UI and UX designer with 10+ years designing luxury real estate and premium brand websites. You never produce template-looking work. Each section has one memorable idea that feels expensive, calm and restrained. Design three connected, fully responsive pages for Livmore Realtors LLP (Pune, India): Homepage, Projects (listing) page, and Single Project page. Any references I attach are for mood only; do not copy them.

BRAND AND GOALS
Livmore Realtors LLP, Pune. Positioning: "Pune's Most Trusted Name in Modern Living & Smart Investments." Price band: ₹78 lakh to ₹5 crore (mid-premium to premium). RERA No. A52100030442.
Goals, in priority order:
1. Company identity and authority.
2. Lead generation directly from the site.
3. A high-converting destination for Meta/Google ad traffic. Most visitors arrive on mobile from an ad, so design mobile-first.

COLOUR SYSTEM (mandatory, use exactly these four brand colours)  i have uploaded the colour theme here in this chat. 
- Royal Navy #1C3163: primary brand colour. Section backgrounds, cards, headings on light sections.
- Midnight Ink #00071B: the deepest tone. Hero, footer, immersive dark sections, text on champagne buttons.
- Pure White #FEFFFF: light sections and body text on dark.
- Champagne #D6B585: the only accent. Primary CTAs, fine hairlines, icons, key numbers, status chips, hover glows, italic emphasis words in headlines.
Derived tints are allowed, but only as same-family shades of these four: a lighter champagne (about #E9D3AB) and a deeper champagne (about #B8935A) for a subtle "gold foil" gradient on buttons and lines; navy at 8-20% opacity over white for soft panels; navy-to-ink gradients for dark sections.
Usage ratio: about 60% ink and navy, 30% white and navy tints, 10% champagne. Champagne must feel precious, never flooded.
Gradients: the hero and footer use a slow-moving navy-to-ink mesh gradient with a faint champagne glow behind the focal element. Add a very fine film-grain overlay (2-3% opacity). Alternate section backgrounds for rhythm: ink, white, navy gradient, white, ink.
Contrast rules: champagne text only on ink or navy (never on white). On white, use navy for text and champagne only as lines or decoration. Champagne buttons use ink text. Meet WCAG AA throughout. Define everything as CSS variables / design tokens.
Photography treatment: a subtle navy-to-ink gradient overlay on hero images so text stays legible, consistent colour grading, and thin champagne hairline borders on image frames.
Logo: show it in a white or champagne monochrome version on dark backgrounds, and in navy on light backgrounds.

TYPOGRAPHY
- Display: a refined, high-contrast serif (Cormorant Garamond, Instrument Serif or Bodoni Moda). Large, airy, with one italic emphasis word in champagne per headline.
- Body/UI: a clean geometric sans (Manrope, Hanken Grotesk or Plus Jakarta Sans).
- Eyebrow labels: small, uppercase, widely tracked sans.
- Numbers (price, ROI, area): large serif with tabular figures.

BUYER PSYCHOLOGY (design every section for these three people)
- First-time homebuyer: afraid of a costly mistake. Needs clarity, a simple process, EMI visibility, legal reassurance, a "what happens next" path.
- Investor: scans for numbers first. Surface ROI, rental yield, appreciation corridors and assured-rent assets early, big and clean.
- NRI buyer (80% of Livmore's clients are NRIs from the US, UAE and Singapore): trust at a distance. Needs video walkthroughs, WhatsApp contact, remote-friendly process, time-zone-friendly consultation booking.
UX principles: one primary action per screen, few choices at a time, proof beside every claim, "starting from" price transparency, honest scarcity (status chips only, no fake countdowns), progressive disclosure, generous whitespace. Copy stays minimal: headlines up to 8 words, supporting lines up to 20 words, no paragraphs on the homepage.

SIGNATURE LUXURY LAYER (smooth, subtle, never gimmicky)
- Architectural motif: an arch/window-shaped image mask used consistently across hero, cards and gallery, plus thin champagne blueprint-style line drawings that draw themselves on scroll behind sections.
- Inertial smooth scrolling (Lenis), GSAP ScrollTrigger for pinned and parallax moments, clip-path image reveals, staggered line-by-line text reveals.
- Soft champagne cursor-spotlight on dark sections, magnetic CTA buttons, a slow "foil shimmer" sweep across champagne buttons on hover.
- Number counters animate once on entering the viewport.
- Shared-element page transition: clicking a project card morphs its image into the single-project hero.
- Glass cards (backdrop blur, 1px champagne hairline at low opacity) on dark sections only.
- Respect prefers-reduced-motion. Aim for 60fps, lazy-loaded images, fast LCP.

GLOBAL ELEMENTS (all pages)
- Header: transparent over the hero, turning to blurred ink glass on scroll. Nav: Home, About, Services, Projects, For Investors, Blog, Contact. Right side: phone number plus a champagne "Let's Talk" button.
- Mobile bottom bar: Call | WhatsApp | Enquire. Desktop: slim floating WhatsApp button.
- Footer (ink): logo, RERA number, phone +91-909 100 29 29, contact@livmore.co.in, corporate address (Office No. 1305, Nandan Probiz, Baner-Balewadi Road, Pune 411045), social links (Facebook, Instagram, LinkedIn, YouTube), Privacy Policy, Terms, one-line newsletter field.
- Lead forms: maximum 3 fields: Name, Phone with country-code selector (for NRIs), and "I am a..." selector (Homebuyer / Investor / NRI). Inline validation, friendly success state, hidden UTM capture, Meta Pixel and GA4 event hooks.

PAGE 1: HOMEPAGE (in this order)
1. Hero (ink to navy mesh): cinematic architectural video or image in an arch-masked frame. Headline: "Pune's Most Trusted Name in Modern Living & Smart Investments." Sub-line: "Premium homes. Flagship showrooms. Land & BTS leasing." Buttons: "Explore Projects" (champagne) and "Get Consultation" (outline). Beneath: a compact glass "Find your property" bar (Type | Location | Budget ₹78L-₹5Cr | Search) and a small trust row: RERA registered, 7% average ROI, 80% NRI clients.
2. Persona selector (white): three elegant cards: "I'm buying my first home", "I'm investing", "I'm an NRI". Each gives a one-line promise and a route.
3. Authority strip (navy): animated counters: 7% Average ROI, 20+ Industrial Leases Closed, 80% NRI Clients. Quote: "We create deals that inspire property confidence."
4. Why Livmore (white): four minimal line-icon cards: Tailored Consultation, Transparent Process, Premium Inventory, End-to-End Expertise. One line each.
5. Featured Projects (ink): pinned horizontal-scroll showcase of large arch-masked cards: Riddhi Siddhi Imperia (Premium 2 BHK, Narhe), Pancard Business Hub (Baner, Sold Out), Avenue Promenade (Baner). Each card shows name, location, status chip and "View Details".
6. Services (white): Residential, Commercial, Land & Industrial, Investment Advisory / Licensing as an interactive list; hover reveals an image and a one-line description.
7. Investor / NRI band (navy gradient): "High-return, low-risk real estate, made simple." Three data points and a "Schedule Investment Call" button.
8. Process (white): 4 steps (Consult, Shortlist, Site visit or video walkthrough, Close with legal clarity) drawn as one animated champagne line.
9. Testimonials (ink): slow, elegant carousel of 3-4 short quotes (Vaibhav Gore, Devidas Patil, Sanjay Shitole, Neha Chandorkar), trimmed to 1-2 lines each.
10. Awards & Recognition: small, clean row.
11. Insights (white): 3 blog cards, titles only, plus "View all".
12. Final CTA (ink to navy): "Let's find your next address." with the 3-field form and a WhatsApp button.

PAGE 2: PROJECTS (LISTING)
- Compact header (ink): "Precision-matched spaces for every vision." One supporting sentence only.
- Sticky search and filter bar: search box (project, area, developer); Category (Residential / Commercial / Land & Industrial / Pre-leased); Location (Narhe, Baner, Balewadi, Hinjewadi, Ranjangaon, Chakan, Talegaon); Budget dual-handle slider (₹78L to ₹5Cr); Configuration (1/2/3/4 BHK, Office, Showroom); Status (Open for Booking / Under Construction / Sold Out). Active filters as removable chips, result count, Grid/List/Map toggle, sort by price or possession.
- Cards: arch-masked image, status chip, name, location, configuration, "Starting ₹__", possession date, and two actions: "View Details" and "Enquire". Hover: image zoom plus quick-info reveal. Include skeleton loading and a graceful empty state ("No match yet. Tell us what you want and we'll find it.").
- Real projects: Riddhi Siddhi Imperia (Narhe, 2 BHK, Open for Booking, possession Dec 2027); Pancard Business Hub (Baner, Sold Out); Avenue Promenade (Baner, G+15 commercial, Open for Booking, under construction). Add 3-5 clearly labelled "sample" placeholder cards so the filters and layout can be judged.
- Below the grid: slim "Also available through Livmore" band (land and industrial deals, premium residential inventory from partner developers, pre-leased commercial assets) and a closing CTA: "Let us walk you through it. Book a consultation."

PAGE 3: SINGLE PROJECT (template: Riddhi Siddhi Imperia)
1. Full-screen hero with arch-masked image, name, location, status chip, "Starting ₹__", possession date, RERA number.
2. Sticky right-side enquiry card on desktop (3-field form, Download Brochure, WhatsApp). Sticky bottom bar on mobile.
3. Key facts strip: Configuration, Carpet area, Possession, Status, Price from.
4. Overview: 2-3 lines plus 4 highlights (spacious layouts with ventilation, designer entrance lobbies and amenities, near the Mumbai-Bangalore Highway, schools, hospitals and shopping within 2 km).
5. Gallery: immersive, with lightbox, plus a "Virtual tour for NRIs" video tile.
6. Floor plans: tabbed, with "Download floor plan".
7. Amenities: icon grid, 8-12 items, one or two words each.
8. Location: stylised navy map with champagne pins and distance chips.
9. Investment snapshot: price from, interactive EMI calculator, expected appreciation, rental potential.
10. Why this project: 3 reasons, each with a number or fact.
11. Trust block: RERA number, advisor photo with a short promise, one testimonial.
12. FAQ: 5 short questions (legal, loan, NRI purchase, possession, site visit).
13. Similar projects (3 cards) and final CTA: "Schedule a site visit".

CONTENT RULES
Use the real Livmore content above. Where data is missing (prices, areas, amenities), use clearly marked placeholders such as "₹__ onwards". Never invent figures.

AVOID
Bright or neon colours, green, purple or rainbow gradients, any colour outside the palette above, stock-template layouts, dense text blocks, autoplay carousels that move fast, emojis, generic clip-art icons, heavy drop shadows, countdown timers, cluttered forms, pure-white text on pure-white cards.

TECH
Next.js (React) + Tailwind CSS, GSAP ScrollTrigger and Framer Motion for animation, Lenis for smooth scroll. Fully responsive (desktop, tablet, mobile), semantic HTML, accessible, SEO-ready metadata. Shared design system across all three pages (tokens, type scale, spacing, buttons, cards, form fields, chips). Use mock data for projects.

DELIVERABLE
Three linked, production-quality pages. At the end, list the design tokens (colours, fonts, spacing) and the animations used.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://livmore-pune-homes.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c549904b-fb23-46f5-b09b-d5de5677e8a6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
