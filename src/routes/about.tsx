import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Linkedin, Pause, Play, Quote } from "lucide-react";
import skyline from "@/assets/about-pune-skyline.jpg";
import { aboutMetrics, milestones, clientVoices } from "@/data/about";
import { PHONE_TEL, RERA, WHATSAPP } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Blueprint, Counter, Eyebrow, Headline, IconArch, IconArrow, IconCompass, IconKey, IconLayers, IconPhone, IconShield, IconWhatsApp, Magnetic, Reveal, Section, Spotlight } from "@/components/lux";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Livmore Realtors LLP — Property Confidence in Pune" },
      { name: "description", content: "Meet Livmore Realtors LLP, Pune. Our principles, people and approach to transparent property advice for families, investors and businesses." },
      { property: "og:title", content: "About Livmore — People Behind Property Confidence" },
      { property: "og:description", content: "Explore Livmore's principles, leadership and commitment to clear property decisions in Pune." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://livmore-pune-homes.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://livmore-pune-homes.lovable.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <div className="about-page">
    <AboutHero />
    <Manifesto />
    <Story />
    <Principles />
    <Leadership />
    <Numbers />
    <Difference />
    <Recognition />
    <Voices />
    <FinalContact />
  </div>;
}

function AboutHero() {
  return <section className="about-hero mesh grain">
    <div className="about-hero-image arch-frame">
      <div className="arch about-skyline">
        <img src={skyline} alt="Illustrative Pune skyline at dusk, inspired by Baner" width={1920} height={1024} fetchPriority="high" />
      </div>
    </div>
    <div className="about-hero-copy">
      <Reveal><Eyebrow>About Livmore</Eyebrow></Reveal>
      <Headline as="h1" className="mt-6 text-5xl sm:text-6xl lg:text-7xl" lines={["We create deals that", "inspire property *confidence*."]} />
      <Reveal delay={250}><p className="mt-6 text-sm text-pearl/80">Livmore Realtors LLP, Pune.</p></Reveal>
      <Reveal delay={400} className="mt-8"><Magnetic><Button asChild variant="foil" size="natural"><a href={`tel:${PHONE_TEL}`}>Meet an advisor <IconArrow /></a></Button></Magnetic></Reveal>
    </div>
    <p className="about-image-note">[Illustrative skyline · Baner photograph pending]</p>
  </section>;
}

function Manifesto() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let context: { revert: () => void } | undefined;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.fromTo(".about-manifesto-word", { opacity: 0.2 }, { opacity: 1, stagger: 0.15, ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 45%", scrub: true } });
      }, root);
    })();
    return () => { disposed = true; context?.revert(); };
  }, []);
  return <Section className="bg-background">
    <div ref={root} className="grid gap-10 lg:grid-cols-12">
      <Reveal className="lg:col-span-3"><Eyebrow tone="navy">Our belief</Eyebrow><p className="mt-5 max-w-52 text-sm leading-relaxed text-muted-foreground">Clarity. In every conversation.<br />Confidence. In every decision.</p></Reveal>
      <div className="lg:col-span-9">
        <p className="font-display text-4xl leading-tight text-navy sm:text-5xl lg:text-6xl" aria-label="[Brand manifesto, 40–50 words]">
          {"[Brand manifesto, 40–50 words]".split(" ").map((word, i) => <span key={i} className="about-manifesto-word" aria-hidden>{word} </span>)}
        </p>
        <p className="mt-8 max-w-xl border-t pt-5 text-sm leading-relaxed text-muted-foreground">[Approved statement on clarity, data-driven decisions and transparent transactions for families, investors and businesses.]</p>
      </div>
    </div>
  </Section>;
}

function Story() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let context: { revert: () => void } | undefined;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || !root.current || !track.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      context = media;
      media.add("(min-width: 1024px)", () => {
        const distance = () => Math.max(0, (track.current?.scrollWidth ?? 0) - (root.current?.clientWidth ?? 0) + 96);
        gsap.to(track.current, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: root.current, start: "top 72px", end: () => `+=${Math.max(700, distance())}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      });
    })();
    return () => { disposed = true; context?.revert(); };
  }, []);
  return <section ref={root} className="surface-ink grain about-story overflow-hidden">
    <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
      <Eyebrow>Our story</Eyebrow>
      <Headline className="mt-5 text-4xl md:text-6xl" lines={["A journey built on *trust*."]} />
      <p className="mt-5 text-sm text-pearl/60">[Milestone dates and stories awaiting confirmation]</p>
    </div>
    <ol ref={track} className="about-timeline relative z-[2]">
      {milestones.map((m, i) => <li key={m.year} className="about-milestone">
        <span className="eyebrow text-pearl/50">Chapter 0{i + 1}</span>
        <span className="about-timeline-dot" aria-hidden />
        <p className="mt-8 font-display text-3xl text-champagne md:text-4xl">{m.year}</p>
        <h3 className="mt-4 text-2xl leading-tight text-pearl">{m.title}</h3>
      </li>)}
    </ol>
  </section>;
}

const principles = [
  { Icon: IconCompass, title: "Tailored Consultation", text: "Solutions based on lifestyle, ROI goals or commercial scale." },
  { Icon: IconShield, title: "Transparent Process", text: "Clarity across legalities, pricing and paperwork." },
  { Icon: IconLayers, title: "Premium Inventory", text: "Curated listings in high-appreciation corridors." },
  { Icon: IconKey, title: "End-to-End Expertise", text: "From land acquisition to leasing and licensing." },
];

function Principles() {
  return <Section className="bg-background">
    <Reveal><Eyebrow tone="navy">What we stand for</Eyebrow></Reveal>
    <Headline className="mt-5 text-4xl text-navy md:text-6xl" lines={["Personal advice. Principled decisions."]} />
    <div className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {principles.map(({ Icon, title, text }, i) => <Reveal key={title} delay={i * 100} className="border-t pt-7">
        <Icon className="h-8 w-8 text-navy" /><h3 className="mt-9 text-3xl leading-tight text-navy">{title}</h3><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
      </Reveal>)}
    </div>
  </Section>;
}

function Leadership() {
  return <Section className="surface-navy grain overflow-hidden">
    <div className="grid items-start gap-16 lg:grid-cols-12">
      <div className="lg:col-span-4"><Eyebrow>Leadership</Eyebrow><Headline className="mt-5 text-4xl md:text-6xl" lines={["People behind", "the *promise*."]} /><p className="mt-7 max-w-xs text-sm leading-relaxed text-pearl/70">[Founder introductions and personal philosophies awaiting approval]</p></div>
      <div className="grid gap-12 sm:grid-cols-2 lg:col-span-8">
        {[1, 2].map((n) => <Reveal key={n} delay={n * 100} as="article" className="about-leader group">
          <div className="arch-frame"><div className="arch about-monogram flex aspect-[4/5] flex-col items-center justify-center gap-5">
            <IconArch className="h-14 w-14 text-champagne" /><span className="font-display text-7xl text-pearl/75">LM</span><p className="text-xs text-pearl/65">[Portrait pending]</p>
          </div></div>
          <h3 className="mt-7 text-3xl">[Founder name]</h3><p className="eyebrow mt-3 text-champagne">[Title]</p><p className="mt-5 font-display text-xl text-pearl/80">[One-line philosophy]</p>
          <details className="about-leader-bio mt-5 border-t border-[var(--hairline)] pt-4">
            <summary className="min-h-12 cursor-pointer text-sm text-pearl/75 focus-visible:outline-2 focus-visible:outline-champagne">Biography &amp; LinkedIn</summary>
            <div className="about-bio-content"><p className="text-sm leading-relaxed text-pearl/70">[Short founder biography]</p><span className="mt-4 flex items-center gap-2 text-xs text-champagne"><Linkedin className="h-4 w-4" />[LinkedIn URL pending]</span></div>
          </details>
        </Reveal>)}
      </div>
    </div>
  </Section>;
}

function Numbers() {
  return <Section className="surface-ink">
    <Eyebrow>By the numbers</Eyebrow>
    <div className="mt-12 grid gap-x-10 gap-y-12 border-y border-[var(--hairline)] py-12 sm:grid-cols-2 lg:grid-cols-4">
      {aboutMetrics.map((m) => <div key={m.label}><Counter to={m.value} suffix={m.suffix} className="text-7xl text-champagne md:text-8xl" /><p className="eyebrow mt-4 text-pearl/70">{m.label}</p></div>)}
      <div><p className="font-display text-3xl leading-tight text-champagne">[Number of<br />families helped]</p><p className="eyebrow mt-4 text-pearl/70">Families helped</p></div>
    </div>
    <p className="mt-6 text-xs leading-relaxed text-pearl/55">ROI is an average, not a guaranteed return. [Reporting period and supporting records pending]</p>
  </Section>;
}

function Difference() {
  return <Section className="bg-background">
    <Reveal><Eyebrow tone="navy">How we're different</Eyebrow></Reveal>
    <Headline className="mt-5 text-4xl text-navy md:text-6xl" lines={["More than a transaction."]} />
    <p className="mt-6 text-sm text-muted-foreground">[Comparison and service commitments awaiting verification]</p>
    <div className="mt-14 overflow-x-auto">
      <table className="about-comparison w-full text-left">
        <caption className="sr-only">Typical broker and Livmore service comparison, pending approval</caption>
        <thead><tr><th scope="col">Typical broker</th><th scope="col">Livmore</th></tr></thead>
        <tbody>{["Verified inventory", "Legal due diligence", "NRI desk", "Post-sale support"].map((item) => <tr key={item}>
          <td><span className="block text-sm text-navy/70">{item}</span><span className="mt-2 block text-xs text-muted-foreground">[Service varies by broker]</span></td>
          <td><div className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-champagne-deep" /><div><span className="block font-display text-2xl text-navy">{item}</span><span className="mt-2 block text-xs text-muted-foreground">[Scope and evidence to confirm]</span></div></div></td>
        </tr>)}</tbody>
      </table>
    </div>
  </Section>;
}

function Recognition() {
  return <Spotlight className="surface-ink grain overflow-hidden py-[var(--space-section)]">
    <Blueprint className="-right-24 top-0 h-full w-96 opacity-40" />
    <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
      <Eyebrow>Recognition</Eyebrow><Headline className="mt-5 text-4xl md:text-6xl" lines={["Trust, earned. *Recognition*, shared."]} />
      <div className="mt-16 grid gap-12 sm:grid-cols-3">
        {[1, 2, 3].map((n) => <Reveal as="figure" key={n} delay={n * 100} className="about-award text-center">
          <div className="arch-frame mx-auto max-w-64"><div className="arch about-award-slot flex aspect-[4/3] items-center justify-center"><IconArch className="h-12 w-12 text-champagne/70" /></div></div>
          <figcaption className="mt-7 text-sm text-pearl/75">[Award image 0{n} pending]<span className="mt-2 block text-xs text-pearl/50">[Award title and year]</span></figcaption>
        </Reveal>)}
      </div>
      <div className="mt-16 flex flex-col gap-6 border-t border-[var(--hairline)] pt-8 md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-3 text-sm text-pearl/80"><IconShield className="h-5 w-5 shrink-0 text-champagne" />RERA No. {RERA}</p>
        <p className="max-w-md text-sm leading-relaxed text-pearl/60">[Partner developers: VJ · Gera · Nyati · Kasturi — relationship confirmation pending]</p>
      </div>
    </div>
  </Spotlight>;
}

function Voices() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!playing || interacting) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % clientVoices.length), 9000);
    return () => window.clearInterval(id);
  }, [playing, interacting]);
  return <Section className="bg-background">
    <div className="grid gap-12 lg:grid-cols-12" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }}>
      <div className="lg:col-span-4"><Eyebrow tone="navy">Voices</Eyebrow><Headline className="mt-5 text-4xl text-navy md:text-5xl" lines={["In their own words."]} /></div>
      <div className="lg:col-span-8" role="region" aria-roledescription="carousel" aria-label="Client voices">
        <Quote className="h-9 w-9 text-navy/30" />
        <div className="mt-6 min-h-56 sm:min-h-44" aria-live={playing ? "off" : "polite"}>
          <figure key={index} className="about-voice"><blockquote className="font-display text-3xl leading-tight text-navy md:text-4xl">[Approved testimonial from {clientVoices[index]}]</blockquote><figcaption className="eyebrow mt-7 text-navy">{clientVoices[index]}</figcaption><p className="mt-3 text-xs text-muted-foreground">[Original quotation and publication consent pending]</p></figure>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 border-t pt-5">
          <span className="eyebrow text-navy/60">0{index + 1} / 04</span>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-12 w-12 text-navy" aria-label="Previous testimonial" onClick={() => { setPlaying(false); setIndex((i) => (i + 3) % 4); }}><ArrowLeft /></Button>
            <Button variant="ghost" size="icon" className="h-12 w-12 text-navy" aria-label={playing ? "Pause testimonials" : "Play testimonials"} onClick={() => setPlaying((p) => !p)}>{playing ? <Pause /> : <Play />}</Button>
            <Button variant="ghost" size="icon" className="h-12 w-12 text-navy" aria-label="Next testimonial" onClick={() => { setPlaying(false); setIndex((i) => (i + 1) % 4); }}><ArrowRight /></Button>
          </div>
        </div>
      </div>
    </div>
  </Section>;
}

function FinalContact() {
  return <Spotlight id="enquire" className="mesh grain overflow-hidden py-[var(--space-section)]">
    <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)] text-center">
      <Reveal><p className="eyebrow text-champagne">A conversation, not a commitment</p></Reveal>
      <Headline className="mt-7 text-5xl md:text-7xl" lines={["Let's talk about", "your next *address*."]} />
      <Reveal className="mt-10 flex flex-wrap justify-center gap-4"><Magnetic><Button asChild variant="foil" size="natural"><a href={`tel:${PHONE_TEL}`}><IconPhone />Let's Talk</a></Button></Magnetic><Button asChild variant="line" size="natural"><a href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp className="text-champagne" />WhatsApp</a></Button></Reveal>
      <p className="mt-10 text-xs text-pearl/55">Livmore Realtors LLP · Pune · RERA {RERA}</p>
    </div>
  </Spotlight>;
}