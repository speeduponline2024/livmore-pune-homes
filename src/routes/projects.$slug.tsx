import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { projects, RERA, PHONE_TEL, WHATSAPP, formatPrice } from "@/data/projects";
import interior from "@/assets/interior-living.jpg";
import residential from "@/assets/project-residential.jpg";
import tower from "@/assets/hero-tower.jpg";
import commercial from "@/assets/project-commercial.jpg";
import {
  Reveal, Headline, Eyebrow, LeadForm, ProjectCard, Section, Spotlight, Magnetic,
  IconArrow, IconWhatsApp, IconDownload, IconPlay, IconClose, IconPhone, IconPin, IconArch, IconShield,
} from "@/components/lux";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const p = projects.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name}, ${loaderData.location} — ${loaderData.configLabel} | Livmore` },
          { name: "description", content: `${loaderData.name} in ${loaderData.location}, Pune. ${loaderData.configLabel}, ${loaderData.status}. RERA registered.` },
          { property: "og:title", content: `${loaderData.name} — ${loaderData.location}, Pune` },
          { property: "og:description", content: `${loaderData.configLabel} · ${loaderData.status} · Possession ${loaderData.possession}` },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Project unavailable | Livmore" }, { name: "robots", content: "noindex" }],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const p = Route.useLoaderData();
  const facts = [
    { k: "Configuration", v: p.configLabel },
    { k: "Carpet area", v: "__ sq.ft" },
    { k: "Possession", v: p.possession },
    { k: "Status", v: p.status },
    { k: "Price from", v: formatPrice(p) },
  ];
  return (
    <>
      {/* Hero */}
      <Spotlight as="section" className="mesh grain min-h-[100svh] overflow-hidden pt-28 pb-16">
        <div className="relative z-[2] mx-auto grid max-w-[1440px] items-end gap-12 px-[var(--space-gutter)] lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6 lg:pb-16">
            <nav aria-label="Breadcrumb" className="eyebrow text-pearl/60"><Link to="/projects" className="hover:text-champagne">Projects</Link> / {p.location}</nav>
            <span data-status={p.status} className="chip mt-6">{p.status}</span>
            <Headline as="h1" className="mt-6 text-5xl md:text-7xl lg:text-8xl" lines={p.name.split(" ").length > 2 ? [p.name.split(" ").slice(0, -1).join(" "), `*${p.name.split(" ").slice(-1)[0]}*`] : [p.name]} />
            <p className="mt-5 flex items-center gap-2 text-pearl/75"><IconPin className="h-4 w-4 text-champagne" />{p.location}, Pune · {p.configLabel}</p>
            <div className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-[var(--hairline)] pt-6">
              <div><p className="eyebrow text-pearl/60">Starting</p><p className="num mt-1 text-4xl text-champagne">{formatPrice(p)}</p></div>
              <div><p className="eyebrow text-pearl/60">Possession</p><p className="num mt-1 text-4xl">{p.possession}</p></div>
            </div>
            <p className="eyebrow mt-8 text-pearl/50">MahaRERA · {RERA}</p>
            {p.sample && <p className="mt-3 text-xs text-champagne-light">Sample listing for layout preview.</p>}
          </div>
          <div className="order-1 mx-auto w-[80%] max-w-lg lg:order-2 lg:col-span-6 lg:w-full">
            <div className="arch-frame"><div className="arch img-grade aspect-[4/5]">
              <img src={p.image} alt={p.name} fetchPriority="high" style={{ viewTransitionName: `project-${p.slug}` }} className="h-full w-full object-cover" />
            </div></div>
          </div>
        </div>
      </Spotlight>

      <div className="relative bg-background">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-[var(--space-gutter)] lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0">
            {/* Facts */}
            <dl className="grid grid-cols-2 gap-px border-b bg-border sm:grid-cols-3 lg:grid-cols-5">
              {facts.map((f) => <div key={f.k} className="bg-background py-8 pr-4"><dt className="eyebrow text-navy/60">{f.k}</dt><dd className="num mt-2 text-2xl text-navy">{f.v}</dd></div>)}
            </dl>

            {/* Overview */}
            <div className="py-[var(--space-section)]">
              <Reveal><Eyebrow tone="navy">Overview</Eyebrow></Reveal>
              <Headline className="mt-5 max-w-2xl text-4xl text-navy md:text-5xl" lines={["Light, air and room", "to *grow*."]} />
              <p className="mt-6 max-w-xl text-muted-foreground">Thoughtfully planned premium homes in {p.location}, designed for families who value space, calm and connectivity.</p>
              <ul className="mt-12 grid gap-8 sm:grid-cols-2">
                {["Spacious layouts with natural ventilation", "Designer entrance lobbies and amenities", "Near the Mumbai–Bangalore Highway", "Schools, hospitals and shopping within 2 km"].map((h, i) => (
                  <Reveal as="li" key={h} delay={i * 100} className="flex gap-4 border-t pt-5"><span className="num text-champagne-deep">0{i + 1}</span><span className="text-lg text-navy">{h}</span></Reveal>
                ))}
              </ul>
            </div>
          </div>
          <aside className="hidden lg:block">
            <div className="surface-ink sticky top-24 -mt-24 z-10 rounded-sm border border-[var(--hairline)] p-8">
              <p className="eyebrow text-champagne">Enquire · {p.name}</p>
              <div className="mt-6"><LeadForm source={`project-${p.slug}`} cta="Get price & availability" /></div>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--hairline)] pt-6">
                <a href="#" className="btn-line !px-3 !text-[0.7rem] text-pearl"><IconDownload className="h-4 w-4 text-champagne" />Brochure</a>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-line !px-3 !text-[0.7rem] text-pearl"><IconWhatsApp className="h-4 w-4 text-champagne" />WhatsApp</a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Gallery />
      <FloorPlans />
      <Amenities />
      <LocationMap location={p.location} />
      <Investment />
      <WhyThis />
      <Trust />
      <FAQ />

      <Section className="bg-background">
        <Reveal><Eyebrow tone="navy">Similar projects</Eyebrow></Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => <ProjectCard key={x.slug} p={x} />)}
        </div>
      </Section>

      <Spotlight as="section" id="enquire" className="premium-cta surface-navy grain py-[var(--space-section)]">
        <div className="relative z-[2] mx-auto grid max-w-[1440px] gap-14 px-[var(--space-gutter)] lg:grid-cols-2">
          <div>
            <Headline className="text-5xl md:text-7xl" lines={["Schedule a", "site *visit*."]} />
            <p className="mt-6 max-w-sm text-pearl/70">In person, or a live video walkthrough from anywhere in the world.</p>
          </div>
          <div className="glass rounded-sm p-8 md:p-10"><LeadForm source={`project-final-${p.slug}`} cta="Schedule a site visit" /></div>
        </div>
      </Spotlight>

      {/* Mobile sticky bar */}
      <div className="glass fixed inset-x-0 bottom-0 z-40 grid grid-cols-[auto_auto_1fr] items-center gap-2 p-3 lg:hidden">
        <a href={`tel:${PHONE_TEL}`} aria-label="Call" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline)] text-champagne"><IconPhone className="h-4 w-4" /></a>
        <a href={WHATSAPP} aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline)] text-champagne"><IconWhatsApp className="h-4 w-4" /></a>
        <a href="#enquire" className="btn-foil !py-3">Enquire · {formatPrice(p)}</a>
      </div>
    </>
  );
}

function Gallery() {
  const imgs = [interior, residential, tower, commercial];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Spotlight as="section" className="surface-ink grain py-[var(--space-section)]">
      <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
        <Reveal><Eyebrow>Gallery</Eyebrow></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
          {imgs.map((src, i) => (
            <Reveal key={i} variant="clip-reveal" delay={i * 120} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <button onClick={() => setOpen(i)} className={`group block h-full w-full overflow-hidden ${i === 0 ? "arch aspect-[4/5] md:aspect-auto md:h-full" : "aspect-square rounded-sm"}`} aria-label={`Open image ${i + 1}`}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105" />
              </button>
            </Reveal>
          ))}
          <a href="#" className="glass group col-span-2 flex items-center justify-between gap-4 rounded-sm p-6 md:col-span-4">
            <span><span className="eyebrow block text-champagne">Virtual tour for NRIs</span><span className="mt-2 block font-display text-3xl">Walk through from anywhere.</span></span>
            <IconPlay className="h-12 w-12 shrink-0 text-champagne transition-transform duration-700 group-hover:scale-110" />
          </a>
        </div>
      </div>
      {open !== null && (
        <div role="dialog" aria-modal aria-label="Gallery" className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-6" onClick={() => setOpen(null)}>
          <button aria-label="Close" className="absolute right-6 top-6 text-pearl"><IconClose className="h-7 w-7" /></button>
          <img src={imgs[open]} alt="" className="max-h-[85vh] max-w-full border border-[var(--hairline)] object-contain" />
          <div className="absolute bottom-8 flex gap-3" onClick={(e) => e.stopPropagation()}>
            {imgs.map((_, i) => <button key={i} aria-label={`Image ${i + 1}`} onClick={() => setOpen(i)} className={`h-px ${i === open ? "w-12 bg-champagne" : "w-6 bg-pearl/40"}`} />)}
          </div>
        </div>
      )}
    </Spotlight>
  );
}

function FloorPlans() {
  const tabs = ["2 BHK · Type A", "2 BHK · Type B", "Master plan"];
  const [t, setT] = useState(0);
  return (
    <Section className="bg-background">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div><Reveal><Eyebrow tone="navy">Floor plans</Eyebrow></Reveal><h2 className="mt-5 text-4xl text-navy md:text-5xl">Every square foot, considered.</h2></div>
        <a href="#" className="btn-navy"><IconDownload className="h-4 w-4" />Download floor plan</a>
      </div>
      <div role="tablist" className="mt-10 flex gap-8 border-b">
        {tabs.map((x, i) => <button key={x} role="tab" aria-selected={t === i} onClick={() => setT(i)} className={`-mb-px border-b pb-4 text-sm transition-colors ${t === i ? "border-navy text-navy" : "border-transparent text-navy/50"}`}>{x}</button>)}
      </div>
      <div className="mt-10 grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <Reveal variant="draw" key={t} className="aspect-[4/3] bg-navy-tint p-8">
          <svg viewBox="0 0 400 300" fill="none" stroke="var(--navy)" strokeWidth="1" className="h-full w-full">
            <rect pathLength={1} x="10" y="10" width="380" height="280" />
            <line pathLength={1} x1={t === 1 ? 220 : 180} y1="10" x2={t === 1 ? 220 : 180} y2="290" />
            <line pathLength={1} x1="10" y1="160" x2="180" y2="160" />
            <line pathLength={1} x1="220" y1={t === 2 ? 100 : 190} x2="390" y2={t === 2 ? 100 : 190} />
            <path pathLength={1} d="M290 290 V250 A30 30 0 0 1 350 250 V290" stroke="var(--champagne-deep)" />
          </svg>
        </Reveal>
        <dl className="space-y-6">
          {[["Carpet area", "__ sq.ft"], ["Bedrooms", "2"], ["Balconies", "__"], ["Price from", "₹__ onwards"]].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b pb-4"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="num text-2xl text-navy">{v}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Amenities() {
  const a = ["Clubhouse", "Gymnasium", "Kids' Play", "Landscaped Garden", "Jogging Track", "Power Backup", "CCTV Security", "Lift Access", "Multipurpose Hall", "Parking", "Senior Corner", "Rainwater Harvesting"];
  return (
    <section className="surface-navy grain py-[var(--space-section)]">
      <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
        <Reveal><Eyebrow>Amenities</Eyebrow></Reveal>
        <p className="mt-3 text-xs text-pearl/50">Indicative list — to be confirmed with the developer.</p>
        <ul className="mt-12 grid grid-cols-2 gap-px bg-[var(--hairline)] sm:grid-cols-3 lg:grid-cols-6">
          {a.map((x, i) => (
            <Reveal as="li" key={x} delay={(i % 6) * 60} className="bg-navy p-6"><IconArch className="h-6 w-6 text-champagne" /><p className="mt-6 text-sm">{x}</p></Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LocationMap({ location }: { location: string }) {
  const d = [["Mumbai–Bangalore Hwy", "__ km"], ["Schools", "< 2 km"], ["Hospitals", "< 2 km"], ["Shopping", "< 2 km"]];
  return (
    <Section className="bg-background">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <Reveal><Eyebrow tone="navy">Location</Eyebrow></Reveal>
          <h2 className="mt-5 text-4xl text-navy md:text-5xl">{location}, well connected.</h2>
          <ul className="mt-10 flex flex-wrap gap-3">
            {d.map(([k, v]) => <li key={k} className="rounded-full bg-navy px-4 py-2 text-xs text-pearl">{k} · <span className="num text-sm text-champagne">{v}</span></li>)}
          </ul>
        </div>
        <div className="surface-ink arch-frame relative aspect-[4/3] overflow-hidden rounded-sm">
          <Reveal variant="draw" className="absolute inset-0">
            <svg viewBox="0 0 400 300" className="h-full w-full" fill="none">
              <path pathLength={1} d="M0 220 Q120 180 200 200 T400 150" stroke="var(--champagne)" strokeWidth="1.4" />
              <path pathLength={1} d="M80 0 Q130 150 110 300" stroke="var(--navy)" strokeWidth="6" />
              <path pathLength={1} d="M300 0 Q260 150 320 300" stroke="var(--navy)" strokeWidth="6" />
              <circle pathLength={1} cx="200" cy="140" r="70" stroke="var(--champagne)" strokeWidth="0.5" strokeDasharray="2 4" />
            </svg>
          </Reveal>
          <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-full text-center">
            <IconPin className="mx-auto h-10 w-10 text-champagne" />
            <span className="chip mt-2">{location}</span>
          </div>
          <span className="eyebrow absolute bottom-4 right-4 text-champagne/80">NH48</span>
        </div>
      </div>
    </Section>
  );
}

function Investment() {
  const [price, setPrice] = useState(90);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [yrs, setYrs] = useState(20);
  const P = price * 100000 * (1 - down / 100), r = rate / 1200, n = yrs * 12;
  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const Row = ({ l, v, set, min, max, step, fmt }: { l: string; v: number; set: (n: number) => void; min: number; max: number; step: number; fmt: string }) => (
    <label className="block"><span className="flex justify-between text-sm text-pearl/70"><span>{l}</span><span className="num text-lg text-pearl">{fmt}</span></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="mt-3 w-full accent-[var(--champagne)]" /></label>
  );
  return (
    <Spotlight as="section" className="surface-ink grain py-[var(--space-section)]">
      <div className="relative z-[2] mx-auto grid max-w-[1440px] gap-14 px-[var(--space-gutter)] lg:grid-cols-2">
        <div>
          <Reveal><Eyebrow>Investment snapshot</Eyebrow></Reveal>
          <h2 className="mt-5 text-4xl md:text-5xl">The numbers, <em className="em-gold">plainly</em>.</h2>
          <dl className="mt-12 grid grid-cols-2 gap-6">
            {[["Price from", "₹__ onwards"], ["Expected appreciation", "__% p.a."], ["Rental potential", "₹__ / month"], ["Rental yield", "__%"]].map(([k, v]) => (
              <div key={k} className="border-t border-[var(--hairline)] pt-4"><dt className="eyebrow text-pearl/60">{k}</dt><dd className="num mt-2 text-3xl text-champagne">{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="glass rounded-sm p-8 md:p-10">
          <p className="eyebrow text-champagne">EMI calculator</p>
          <p className="num mt-4 text-6xl text-champagne">₹{Math.round(emi).toLocaleString("en-IN")}<span className="ml-2 font-sans text-sm text-pearl/60">/ month</span></p>
          <div className="mt-10 space-y-7">
            <Row l="Property price" v={price} set={setPrice} min={78} max={500} step={1} fmt={price >= 100 ? `₹${(price / 100).toFixed(2)} Cr` : `₹${price} L`} />
            <Row l="Down payment" v={down} set={setDown} min={10} max={50} step={5} fmt={`${down}%`} />
            <Row l="Interest rate" v={rate} set={setRate} min={7} max={11} step={0.1} fmt={`${rate.toFixed(1)}%`} />
            <Row l="Tenure" v={yrs} set={setYrs} min={5} max={30} step={1} fmt={`${yrs} yrs`} />
          </div>
          <p className="mt-6 text-xs text-pearl/50">Indicative only. Final EMI depends on your lender.</p>
        </div>
      </div>
    </Spotlight>
  );
}

function WhyThis() {
  const r = [["2 km", "Schools, hospitals and shopping within reach"], ["Dec 2027", "Clear, RERA-registered possession timeline"], ["NH48", "Direct access to the Mumbai–Bangalore Highway"]];
  return (
    <Section className="bg-background">
      <Reveal><Eyebrow tone="navy">Why this project</Eyebrow></Reveal>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {r.map(([n, t], i) => <Reveal key={n} delay={i * 120} className="border-t border-navy pt-8"><p className="num text-6xl text-navy">{n}</p><p className="mt-4 text-muted-foreground">{t}</p></Reveal>)}
      </div>
    </Section>
  );
}

function Trust() {
  return (
    <section className="bg-navy-tint py-[var(--space-section)]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[var(--space-gutter)] md:grid-cols-3 md:items-center">
        <div className="flex items-center gap-4"><IconShield className="h-10 w-10 shrink-0 text-champagne-deep" /><div><p className="eyebrow text-navy/60">MahaRERA</p><p className="num text-3xl text-navy">{RERA}</p></div></div>
        <div className="flex items-center gap-5">
          <div className="arch h-24 w-20 shrink-0 bg-navy" aria-label="Advisor photo placeholder" />
          <div><p className="font-display text-2xl text-navy">"I'll answer every question before you sign."</p><p className="eyebrow mt-2 text-navy/60">Advisor name __ · Livmore</p></div>
        </div>
        <blockquote className="border-l border-champagne-deep pl-6"><p className="font-display text-2xl text-navy">"Bought from abroad without a single worry."</p><footer className="eyebrow mt-2 text-navy/60">Neha Chandorkar</footer></blockquote>
      </div>
    </section>
  );
}

function FAQ() {
  const f = [
    ["Is the project legally clear?", "Yes. It is MahaRERA registered, and we share title documents before booking."],
    ["Can I get a home loan?", "We coordinate with leading banks and help you compare offers."],
    ["Can NRIs buy remotely?", "Yes. Video walkthroughs, digital paperwork and power-of-attorney guidance are included."],
    ["When is possession?", "Possession is scheduled for December 2027, as per RERA."],
    ["How do I book a site visit?", "Share your details and choose a slot — in person or on video."],
  ];
  const [o, setO] = useState(0);
  return (
    <Section className="bg-background">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div><Reveal><Eyebrow tone="navy">FAQ</Eyebrow></Reveal><h2 className="mt-5 text-4xl text-navy md:text-5xl">Questions, answered.</h2></div>
        <ul className="border-t">
          {f.map(([q, a], i) => (
            <li key={q} className="border-b">
              <button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="font-display text-2xl text-navy">{q}</span>
                <span className={`text-2xl text-champagne-deep transition-transform duration-500 ${o === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`grid transition-all duration-700 ${o === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}><p className="overflow-hidden text-muted-foreground">{a}</p></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-16 text-center"><Magnetic><a href="#enquire" className="btn-navy">Still unsure? Talk to us <IconArrow className="h-4 w-4" /></a></Magnetic></div>
    </Section>
  );
}
