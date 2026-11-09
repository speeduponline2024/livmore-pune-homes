import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Building2, Compass, FileCheck2, KeyRound, MapPinned } from "lucide-react";
import architecture from "@/assets/project-commercial.jpg";
import residential from "@/assets/project-residential.jpg";
import { services, audiences, type ServiceId } from "@/data/services";
import { projects, WHATSAPP } from "@/data/projects";
import { aboutMetrics } from "@/data/about";
import { Button } from "@/components/ui/button";
import { ServiceConsultation } from "@/components/service-consultation";
import { Counter, Eyebrow, Headline, IconArch, IconArrow, IconWhatsApp, Magnetic, Reveal, Section, Spotlight } from "@/components/lux";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Livmore Services — End-to-End Real Estate Solutions in Pune" },
      { name: "description", content: "Explore Livmore's residential, commercial, investment, BTS leasing, land acquisition and licensing services. Schedule a personal consultation." },
      { property: "og:title", content: "Livmore Services — Tailored Advice. End-to-End Execution." },
      { property: "og:description", content: "Property guidance for homes, business, investors and industrial projects across Pune." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://livmore-pune-homes.lovable.app/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://livmore-pune-homes.lovable.app/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [active, setActive] = useState<ServiceId>("commercial");
  const [audience, setAudience] = useState<number | null>(null);
  const [consultation, setConsultation] = useState<string | null>(null);
  const sectionRefs = useRef(new Map<ServiceId, HTMLElement>());
  const heroImage = useRef<HTMLImageElement>(null);
  const indexRef = useRef<HTMLElement>(null);
  const scrollFrame = useRef(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const position = window.innerHeight * 0.36;
        let candidate: ServiceId = "commercial";
        for (const service of services) {
          const el = sectionRefs.current.get(service.id);
          if (el && el.getBoundingClientRect().top <= position) candidate = service.id;
        }
        setActive(candidate);
        if (heroImage.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) heroImage.current.style.transform = `translateY(${Math.min(window.scrollY * 0.08, 40)}px) scale(1.12)`;
      });
    };
    update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(scrollFrame.current); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  useEffect(() => {
    const nav = indexRef.current;
    const item = nav?.querySelector<HTMLElement>(`[data-service="${active}"]`);
    if (nav && item && window.innerWidth < 1024) nav.scrollTo({ left: item.offsetLeft - nav.clientWidth / 2 + item.clientWidth / 2, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [active]);
  function goTo(id: ServiceId) {
    setActive(id);
    const element = sectionRefs.current.get(id);
    if (!element) return;
    cancelAnimationFrame(scrollFrame.current);
    const start = window.scrollY;
    const offset = window.innerWidth < 1024 ? 148 : 90;
    const end = Math.max(0, start + element.getBoundingClientRect().top - offset);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { window.scrollTo({ top: end, behavior: "instant" }); return; }
    const started = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - started) / 1000);
      window.scrollTo({ top: start + (end - start) * (1 - Math.pow(1 - progress, 3)), behavior: "instant" });
      if (progress < 1) scrollFrame.current = requestAnimationFrame(step);
    };
    scrollFrame.current = requestAnimationFrame(step);
  }
  return <div className="services-page">
    <Spotlight className="mesh grain services-hero overflow-hidden">
      <div className="services-hero-inner">
        <div className="relative z-[2]">
          <Reveal><Eyebrow>Our services</Eyebrow></Reveal>
          <Headline as="h1" className="mt-6 text-5xl sm:text-6xl lg:text-7xl" lines={["Tailored real estate", "solutions. End-to-end", "*execution*."]} />
          <Reveal delay={200}><p className="mt-6 text-sm text-pearl/75">From the first conversation to the final paperwork.</p></Reveal>
          <Reveal delay={350} className="mt-8"><Magnetic><Button variant="foil" size="natural" onClick={() => setConsultation("General consultation")}>Schedule a Consultation <IconArrow /></Button></Magnetic></Reveal>
          <div className="mt-10"><p className="eyebrow mb-4 text-pearl/50">Your next move</p><div className="flex flex-wrap gap-2" role="group" aria-label="Find services for your needs">{audiences.map((a, i) => <Button key={a.label} variant="line" size="natural" aria-pressed={audience === i} onClick={() => { setAudience(i); goTo(a.target); }} className={`px-4 text-xs ${audience === i ? "border-champagne bg-champagne text-ink" : "border-champagne/25 text-pearl"}`}>{a.label}</Button>)}</div></div>
        </div>
        <Reveal variant="clip-reveal" className="arch-frame services-hero-frame"><div className="arch relative aspect-[4/5] overflow-hidden"><img ref={heroImage} src={architecture} alt="Illustrative commercial architecture" width={896} height={1152} fetchPriority="high" className="h-full w-full scale-[1.12] object-cover" /><p className="services-photo-label">[Architectural image placeholder]</p></div></Reveal>
      </div>
      <div className="relative z-[2] mx-auto mt-10 flex max-w-[1440px] justify-between gap-6 border-t border-champagne/20 px-[var(--space-gutter)] pt-5"><span className="eyebrow text-pearl/60">One partner. Every stage.</span><span className="eyebrow text-champagne">Explore our services ↓</span></div>
    </Spotlight>

    <div className="services-index-layout surface-ink">
      <nav ref={indexRef} className="services-index" aria-label="Service index">
        <p className="eyebrow mb-8 hidden text-pearl/50 lg:block">Our expertise / 01—06</p>
        {services.map((s) => <Button key={s.id} data-service={s.id} variant="ghost" size="natural" aria-current={active === s.id ? "location" : undefined} onClick={() => goTo(s.id)} className={`services-index-item ${active === s.id ? "is-active" : ""}`}><span className="services-index-number">{s.number}</span><span>{s.short}</span></Button>)}
        <p className="mt-12 hidden max-w-60 text-xs leading-relaxed text-pearl/50 lg:block">Tailored advice.<br />End-to-end execution.</p>
      </nav>
      <div className="services-panels">
        {services.map((s) => {
          const matching = audience !== null && audiences[audience]?.matches.some((id) => id === s.id);
          const image = s.id === "commercial" ? architecture : s.id === "residential" ? residential : null;
          return <section key={s.id} id={`service-${s.id}`} ref={(el) => { if (el) sectionRefs.current.set(s.id, el); else sectionRefs.current.delete(s.id); }} aria-labelledby={`title-${s.id}`} className={`services-panel ${matching ? "audience-match" : ""}`}>
            <div className="services-panel-top"><span className="num text-6xl text-champagne/80">{s.number}</span><p className="eyebrow text-pearl/45">Livmore / End-to-end</p></div>
            <div className="services-panel-main">
              <div>
                <h2 id={`title-${s.id}`} className="text-4xl leading-tight sm:text-5xl">{s.title}</h2>
                <p className="mt-4 font-display text-2xl leading-tight text-champagne">{s.tagline}</p>
                {"note" in s && <p className="mt-3 text-xs text-pearl/60">{s.note}</p>}
                <p className="eyebrow mt-9 text-pearl/55">What we offer</p>
                <ul className="mt-4">{s.offers.map((offer, i) => { const OfferIcon = [Building2, MapPinned, FileCheck2, KeyRound, Compass][i % 5] ?? Compass; return <li key={offer} className="flex items-start gap-3 border-b border-champagne/15 py-4 text-sm leading-relaxed text-pearl/80"><OfferIcon className="mt-0.5 h-4 w-4 shrink-0 text-champagne" strokeWidth={1.25} /><span>{offer}</span></li>; })}</ul>
              </div>
              <div className="arch-frame services-panel-image"><div className="arch services-placeholder relative flex aspect-[4/5] flex-col items-center justify-center gap-5 overflow-hidden">{image ? <img src={image} alt={`Illustrative ${s.short.toLowerCase()} architecture, actual service photograph pending`} width={896} height={1152} loading="lazy" className="h-full w-full object-cover" /> : <><IconArch className="h-12 w-12 text-champagne/65" /><span className="num text-7xl text-pearl/40">{s.number}</span></>}<p className="services-photo-label">[{s.short} image pending]</p></div></div>
            </div>
            {s.projects.length > 0 && <div className="mt-7 flex flex-wrap gap-2">{s.projects.map((slug) => { const p = projects.find((p) => p.slug === slug); if (!p) return null; return <Link key={slug} to="/projects/$slug" params={{ slug }} className="service-project-chip"><span>{p.status === "Sold Out" ? "Project · Sold out" : "Ongoing project"}</span>{p.name}, {p.location}<IconArrow className="h-3.5 w-3.5" /></Link>; })}</div>}
            <Button variant="ghost" size="natural" className="service-advisor-link mt-7 justify-start px-0 text-sm text-champagne" onClick={() => setConsultation(s.title)}>Talk to an advisor about this <IconArrow /></Button>
          </section>;
        })}
      </div>
    </div>
    <HowWeWork />
    <Section className="surface-navy grain">
      <Eyebrow>Execution, backed by experience</Eyebrow>
      <div className="mt-12 grid gap-10 border-y border-champagne/25 py-10 sm:grid-cols-3">{aboutMetrics.map((m) => <div key={m.label}><Counter to={m.value} suffix={m.suffix} className="text-7xl text-champagne" /><p className="eyebrow mt-4 text-pearl/70">{m.label}</p></div>)}</div>
      <Reveal className="mx-auto mt-14 max-w-2xl text-center"><blockquote className="font-display text-3xl leading-tight">[Approved client testimonial about end-to-end execution]</blockquote><p className="eyebrow mt-6 text-champagne">[Client name / consent pending]</p></Reveal>
      <p className="mt-8 text-center text-xs text-pearl/50">Average ROI is not a guaranteed return. [Reporting period and supporting records pending]</p>
    </Section>
    <Spotlight id="enquire" className="surface-ink grain py-[var(--space-section)]"><div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)] text-center"><Eyebrow>Your next chapter</Eyebrow><Headline className="mt-7 text-5xl md:text-7xl" lines={["Let's make your next move", "the *right* one."]} /><Reveal className="mt-10 flex flex-wrap justify-center gap-4"><Magnetic><Button variant="foil" size="natural" onClick={() => setConsultation("General consultation")}>Schedule a Consultation <IconArrow /></Button></Magnetic><Button asChild variant="line" size="natural"><a href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp className="text-champagne" />WhatsApp</a></Button></Reveal></div></Spotlight>
    <ServiceConsultation service={consultation} onClose={() => setConsultation(null)} />
  </div>;
}

function HowWeWork() {
  const steps = ["Understand your goal", "Shortlist and verify", "Visit or virtual walkthrough", "Close with legal clarity"];
  return <Section className="bg-background"><Eyebrow tone="navy">How we work</Eyebrow><Headline className="mt-5 text-4xl text-navy md:text-6xl" lines={["Every step, considered."]} /><div className="relative mt-16"><Reveal variant="draw" className="absolute inset-x-0 top-2 hidden md:block"><svg viewBox="0 0 1000 4" className="h-1 w-full" preserveAspectRatio="none" aria-hidden><line pathLength={1} x1="0" y1="2" x2="1000" y2="2" stroke="var(--champagne)" strokeWidth="1" /></svg></Reveal><ol className="grid gap-10 md:grid-cols-4">{steps.map((step, i) => <Reveal as="li" key={step} delay={i * 180} className="relative border-l border-champagne pl-6 md:border-0 md:pl-0"><span className="mb-8 hidden h-5 w-5 rounded-full border border-champagne bg-background md:block" /><span className="num text-sm text-navy/55">0{i + 1}</span><h3 className="mt-3 text-3xl leading-tight text-navy">{step}</h3></Reveal>)}</ol></div></Section>;
}