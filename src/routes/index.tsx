import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import hero from "@/assets/hero-tower.jpg";
import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import interior from "@/assets/interior-living.jpg";
import { projects, RERA, WHATSAPP } from "@/data/projects";
import {
  Reveal, Headline, Counter, Eyebrow, Magnetic, Spotlight, Blueprint, LeadForm, ProjectCard, Section,
  IconArrow, IconWhatsApp, IconSearch, IconCompass, IconShield, IconLayers, IconKey, IconArch,
} from "@/components/lux";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Livmore Realtors — Modern Living & Smart Investments in Pune" },
      { name: "description", content: "Premium homes, flagship showrooms, land and BTS leasing across Pune. RERA registered. Trusted by NRIs worldwide." },
      { property: "og:title", content: "Livmore Realtors — Pune's Most Trusted Name in Real Estate" },
      { property: "og:description", content: "Premium homes, flagship showrooms, land and BTS leasing across Pune." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Personas />
      <Authority />
      <WhyLivmore />
      <Featured />
      <Services />
      <InvestorBand />
      <Process />
      <Testimonials />
      <Awards />
      <Insights />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <Spotlight as="section" className="mesh grain min-h-[100svh] overflow-hidden pt-28 pb-16 md:pt-32">
      <div className="relative z-[2] mx-auto grid max-w-[1440px] items-center gap-12 px-[var(--space-gutter)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal><Eyebrow>Livmore Realtors LLP · Pune</Eyebrow></Reveal>
          <Headline as="h1" className="mt-6 text-[2.75rem] leading-[0.98] sm:text-6xl lg:text-[5.4rem]" lines={["Pune's most trusted name", "in *modern* living &", "smart investments."]} />
          <Reveal delay={400}><p className="mt-7 max-w-md text-base text-pearl/75 md:text-lg">Premium homes. Flagship showrooms. Land &amp; BTS leasing.</p></Reveal>
          <Reveal delay={550} className="mt-9 flex flex-wrap gap-3">
            <Magnetic><Link to="/projects" className="btn-foil">Explore Projects <IconArrow className="h-4 w-4" /></Link></Magnetic>
            <a href="#contact" className="btn-line text-pearl">Get Consultation</a>
          </Reveal>
        </div>
        <div className="relative mx-auto w-[78%] max-w-md lg:col-span-5 lg:w-full">
          <div className="absolute -inset-16 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--champagne)_22%,transparent),transparent)] blur-2xl" aria-hidden />
          <Reveal variant="clip-reveal" className="arch-frame relative">
            <div className="arch img-grade aspect-[3/4]">
              <img src={hero} alt="Livmore residential tower at dusk, Pune" width={1024} height={1408} fetchPriority="high" className="h-full w-full scale-105 object-cover" />
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative z-[2] mx-auto mt-14 max-w-[1440px] px-[var(--space-gutter)]">
        <Reveal delay={700}><FindBar /></Reveal>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs tracking-[0.18em] text-pearl/70 uppercase">
          <li><span className="text-champagne">◆</span> RERA Registered</li>
          <li><span className="num text-base text-champagne">7%</span> Average ROI</li>
          <li><span className="num text-base text-champagne">80%</span> NRI Clients</li>
        </ul>
      </div>
    </Spotlight>
  );
}

function FindBar() {
  const sel = "field !border-0 !py-1 bg-transparent text-pearl [&>option]:text-navy";
  return (
    <form action="/projects" className="glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-[1fr_1fr_1.2fr_auto] md:rounded-full">
      <label className="px-6 py-4"><span className="eyebrow block text-champagne">Type</span>
        <select name="cat" className={sel}><option value="">Any</option><option>Residential</option><option>Commercial</option><option>Land & Industrial</option></select></label>
      <label className="px-6 py-4 md:border-l md:border-[var(--hairline)]"><span className="eyebrow block text-champagne">Location</span>
        <select name="loc" className={sel}><option value="">All Pune</option>{["Narhe", "Baner", "Balewadi", "Hinjewadi", "Chakan"].map((l) => <option key={l}>{l}</option>)}</select></label>
      <label className="col-span-2 px-6 py-4 md:col-span-1 md:border-l md:border-[var(--hairline)]"><span className="eyebrow block text-champagne">Budget</span>
        <select name="budget" className={sel}><option value="">₹78L – ₹5Cr</option><option>₹78L – ₹1.5Cr</option><option>₹1.5Cr – ₹3Cr</option><option>₹3Cr – ₹5Cr</option></select></label>
      <button className="btn-foil col-span-2 m-2 md:col-span-1"><IconSearch className="h-4 w-4" />Search</button>
    </form>
  );
}

function Personas() {
  const items = [
    { t: "I'm buying my first home", p: "A clear path, honest EMIs and legal checks done for you.", cta: "Start with clarity", href: "/projects" },
    { t: "I'm investing", p: "Yield-first shortlists across Pune's strongest growth corridors.", cta: "See the numbers", href: "/#investors" },
    { t: "I'm an NRI", p: "Video walkthroughs, remote paperwork and calls on your clock.", cta: "Buy from abroad", href: "/#contact" },
  ];
  return (
    <Section className="bg-background">
      <Reveal><Eyebrow tone="navy">Begin where you are</Eyebrow></Reveal>
      <Headline className="mt-5 max-w-2xl text-4xl text-navy md:text-6xl" lines={["Three journeys,", "one trusted advisor."]} />
      <div className="mt-16 grid gap-px overflow-hidden rounded-sm border bg-border md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 120} className="group bg-background">
            <a href={it.href} className="flex h-full flex-col p-8 transition-colors duration-700 hover:bg-navy-tint md:p-10">
              <span className="num text-sm text-champagne-deep">0{i + 1}</span>
              <h3 className="mt-14 text-3xl text-navy md:text-4xl">{it.t}</h3>
              <p className="mt-4 text-sm text-muted-foreground">{it.p}</p>
              <span className="mt-10 flex items-center gap-2 text-xs font-semibold tracking-widest text-navy uppercase transition-all group-hover:gap-4">{it.cta}<IconArrow className="h-4 w-4 text-champagne-deep" /></span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Authority() {
  return (
    <section id="about" className="surface-navy grain relative overflow-hidden py-[var(--space-section)]">
      <Blueprint className="-right-20 top-0 h-full w-[28rem] opacity-60" />
      <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
        <div className="grid gap-12 border-y border-[var(--hairline)] py-14 sm:grid-cols-3">
          {[{ n: 7, s: "%", l: "Average ROI" }, { n: 20, s: "+", l: "Industrial leases closed" }, { n: 80, s: "%", l: "NRI clients" }].map((s) => (
            <div key={s.l}>
              <Counter to={s.n} suffix={s.s} className="block text-7xl text-champagne md:text-8xl" />
              <p className="eyebrow mt-3 text-pearl/75">{s.l}</p>
            </div>
          ))}
        </div>
        <Reveal><blockquote className="mx-auto mt-20 max-w-3xl text-center font-display text-3xl leading-tight md:text-5xl">"We create deals that inspire <em className="em-gold">property</em> confidence."</blockquote></Reveal>
      </div>
    </section>
  );
}

function WhyLivmore() {
  const items = [
    { i: IconCompass, t: "Tailored Consultation", d: "Advice shaped around your goal, not our inventory." },
    { i: IconShield, t: "Transparent Process", d: "Every cost, document and timeline shared upfront." },
    { i: IconLayers, t: "Premium Inventory", d: "Hand-picked projects from Pune's reputed developers." },
    { i: IconKey, t: "End-to-End Expertise", d: "From first call to keys, loans and leasing." },
  ];
  return (
    <Section className="bg-background">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal><Eyebrow tone="navy">Why Livmore</Eyebrow></Reveal>
          <Headline className="mt-5 text-4xl text-navy md:text-5xl" lines={["Quiet expertise,", "visible results."]} />
        </div>
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:col-span-8">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 100} className="border-t pt-8">
              <it.i className="h-8 w-8 text-champagne-deep" />
              <h3 className="mt-6 text-2xl text-navy">{it.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Featured() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const feat = projects.filter((p) => !p.sample);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.matchMedia();
      (ctx as ReturnType<typeof gsap.matchMedia>).add("(min-width: 1024px)", () => {
        const dist = () => track.current!.scrollWidth - window.innerWidth;
        gsap.to(track.current, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: wrap.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
      });
    })();
    return () => ctx?.revert();
  }, []);
  return (
    <Spotlight as="section" className="surface-ink grain overflow-hidden">
      <div ref={wrap} className="relative z-[2] flex min-h-screen flex-col justify-center py-24">
        <div className="mx-auto w-full max-w-[1440px] px-[var(--space-gutter)]">
          <Reveal><Eyebrow>Featured projects</Eyebrow></Reveal>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <Headline className="text-4xl md:text-6xl" lines={["Addresses worth", "*arriving* at."]} />
            <Link to="/projects" className="btn-line text-pearl">All projects</Link>
          </div>
        </div>
        <div ref={track} className="mt-16 flex gap-10 overflow-x-auto px-[var(--space-gutter)] pb-4 [scrollbar-width:none] lg:overflow-visible lg:gap-16">
          {feat.map((p) => (
            <div key={p.slug} className="w-[78vw] shrink-0 sm:w-[46vw] lg:w-[30vw]"><ProjectCard p={p} tone="dark" /></div>
          ))}
          <div className="hidden w-[20vw] shrink-0 items-center lg:flex">
            <Link to="/projects" className="font-display text-4xl text-pearl hover:text-champagne">View all <em className="em-gold">projects</em> →</Link>
          </div>
        </div>
      </div>
    </Spotlight>
  );
}

function Services() {
  const items = [
    { t: "Residential", d: "Premium apartments from ₹78 lakh to ₹5 crore.", img: residential },
    { t: "Commercial", d: "Flagship showrooms and offices on Pune's prime roads.", img: commercial },
    { t: "Land & Industrial", d: "Land parcels and BTS leasing across industrial belts.", img: hero },
    { t: "Investment Advisory", d: "Yield-led advice and licensing support for every portfolio.", img: interior },
  ];
  const [a, setA] = useState(0);
  return (
    <Section id="services" className="bg-background">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal><Eyebrow tone="navy">Services</Eyebrow></Reveal>
          <ul className="mt-10">
            {items.map((it, i) => (
              <li key={it.t} onMouseEnter={() => setA(i)} onFocus={() => setA(i)} className="border-t last:border-b">
                <button onClick={() => setA(i)} className="flex w-full items-baseline gap-6 py-7 text-left" aria-expanded={a === i}>
                  <span className="num text-sm text-champagne-deep">0{i + 1}</span>
                  <span className="min-w-0">
                    <span className={`block font-display text-4xl transition-all duration-700 md:text-6xl ${a === i ? "translate-x-2 text-navy" : "text-navy/35"}`}>{it.t}</span>
                    <span className={`block overflow-hidden text-sm text-muted-foreground transition-all duration-700 ${a === i ? "mt-3 max-h-12 opacity-100" : "max-h-0 opacity-0"}`}>{it.d}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="arch-frame sticky top-28">
            <div className="arch img-grade relative aspect-[4/5]">
              {items.map((it, i) => <img key={it.t} src={it.img} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1.2s] ease-[var(--ease-lux)] ${a === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />)}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function InvestorBand() {
  return (
    <Spotlight id="investors" as="section" className="surface-navy grain overflow-hidden py-[var(--space-section)]">
      <Blueprint className="-left-24 bottom-0 h-[120%] w-[30rem]" />
      <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
        <Reveal><Eyebrow>For investors &amp; NRIs</Eyebrow></Reveal>
        <Headline className="mt-5 max-w-3xl text-4xl md:text-6xl" lines={["High-return, low-risk real estate,", "made *simple*."]} />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { k: "7%", l: "Average ROI across advised deals" },
            { k: "₹__", l: "Assured-rent assets, starting price" },
            { k: "20+", l: "Industrial leases closed" },
          ].map((d, i) => (
            <Reveal key={d.l} delay={i * 120} className="glass rounded-sm p-8">
              <p className="num text-6xl text-champagne">{d.k}</p>
              <p className="mt-4 text-sm text-pearl/75">{d.l}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12"><Magnetic><a href="#contact" className="btn-foil">Schedule Investment Call <IconArrow className="h-4 w-4" /></a></Magnetic></Reveal>
      </div>
    </Spotlight>
  );
}

function Process() {
  const steps = ["Consult", "Shortlist", "Site visit or video walkthrough", "Close with legal clarity"];
  return (
    <Section className="bg-background">
      <Reveal><Eyebrow tone="navy">How it works</Eyebrow></Reveal>
      <Headline className="mt-5 text-4xl text-navy md:text-6xl" lines={["Four calm steps", "to your keys."]} />
      <div className="relative mt-20">
        <Reveal variant="draw" className="absolute inset-x-0 top-[11px] hidden md:block">
          <svg viewBox="0 0 1000 4" preserveAspectRatio="none" className="h-1 w-full"><line pathLength={1} x1="0" y1="2" x2="1000" y2="2" stroke="var(--champagne-deep)" strokeWidth="1.5" /></svg>
        </Reveal>
        <ol className="grid gap-12 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s} delay={i * 250} className="relative border-l border-champagne-deep pl-6 md:border-0 md:pl-0">
              <span className="absolute -left-[6px] top-1 h-3 w-3 rounded-full border border-champagne-deep bg-background md:static md:block md:h-6 md:w-6" />
              <p className="num mt-0 text-sm text-champagne-deep md:mt-8">Step 0{i + 1}</p>
              <h3 className="mt-2 text-3xl text-navy">{s}</h3>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function Testimonials() {
  const q = [
    { n: "Vaibhav Gore", t: "Clear advice, zero pressure. We closed with complete confidence." },
    { n: "Devidas Patil", t: "Every document explained. The process felt genuinely transparent." },
    { n: "Sanjay Shitole", t: "They found a lease deal that matched our numbers exactly." },
    { n: "Neha Chandorkar", t: "Bought from abroad without a single worry. Truly end-to-end." },
  ];
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((v) => (v + 1) % q.length), 7000); return () => clearInterval(id); }, [q.length]);
  return (
    <Spotlight as="section" className="surface-ink grain py-[var(--space-section)]">
      <div className="relative z-[2] mx-auto max-w-4xl px-[var(--space-gutter)] text-center">
        <Eyebrow>In their words</Eyebrow>
        <div className="relative mt-12 min-h-[14rem] md:min-h-[12rem]" aria-live="polite">
          {q.map((x, k) => (
            <figure key={x.n} className={`absolute inset-0 transition-all duration-[1.4s] ease-[var(--ease-lux)] ${k === i ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-4 opacity-0"}`}>
              <blockquote className="font-display text-3xl leading-tight md:text-5xl">"{x.t}"</blockquote>
              <figcaption className="eyebrow mt-8 text-champagne">{x.n}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-3">
          {q.map((x, k) => <button key={x.n} aria-label={`Show quote from ${x.n}`} onClick={() => setI(k)} className={`h-px transition-all duration-700 ${k === i ? "w-12 bg-champagne" : "w-6 bg-pearl/30"}`} />)}
        </div>
      </div>
    </Spotlight>
  );
}

function Awards() {
  return (
    <section className="bg-navy-tint py-16">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-[var(--space-gutter)] md:flex-row md:justify-between">
        <p className="eyebrow text-navy">Awards &amp; recognition</p>
        <ul className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-navy/80">
          {["Award title __", "Recognition __", "Industry honour __", "Media feature __"].map((a) => (
            <li key={a} className="flex items-center gap-3 font-display text-xl"><IconArch className="h-5 w-5 text-champagne-deep" />{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Insights() {
  const posts = ["Baner vs Balewadi: where value is heading", "An NRI's guide to buying in Pune", "Pre-leased assets, explained simply"];
  return (
    <Section id="insights" className="bg-background">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal><Eyebrow tone="navy">Insights</Eyebrow></Reveal>
          <Headline className="mt-5 text-4xl text-navy md:text-5xl" lines={["Notes from the market."]} />
        </div>
        <a href="#" className="flex items-center gap-2 text-xs font-semibold tracking-widest text-navy uppercase">View all <IconArrow className="h-4 w-4 text-champagne-deep" /></a>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p} delay={i * 100}>
            <a href="#" className="group flex h-full flex-col justify-between border-t border-navy pt-6 pb-2">
              <span className="eyebrow text-navy/60">Article · 0{i + 1}</span>
              <h3 className="mt-10 text-3xl text-navy transition-transform duration-700 group-hover:translate-x-2">{p}</h3>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <Spotlight id="contact" as="section" className="surface-navy grain overflow-hidden py-[var(--space-section)]">
      <div id="enquire" className="relative z-[2] mx-auto grid max-w-[1440px] gap-14 px-[var(--space-gutter)] lg:grid-cols-2">
        <div>
          <Reveal><Eyebrow>Let's talk</Eyebrow></Reveal>
          <Headline className="mt-5 text-5xl md:text-7xl" lines={["Let's find your", "next *address*."]} />
          <p className="mt-6 max-w-sm text-pearl/70">Share three details. An advisor calls you, in your time zone.</p>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-line mt-10 text-pearl"><IconWhatsApp className="h-4 w-4 text-champagne" />WhatsApp us</a>
          <p className="eyebrow mt-10 text-pearl/50">MahaRERA · {RERA}</p>
        </div>
        <div className="glass rounded-sm p-8 md:p-12"><LeadForm source="home-final" cta="Get my consultation" /></div>
      </div>
    </Spotlight>
  );
}
