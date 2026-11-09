import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { PHONE, PHONE_TEL, WHATSAPP, EMAIL, RERA, formatPrice, type Project } from "@/data/projects";

/* ---------- Observe-once reveal ---------- */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { set(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

export function Reveal({ as: Tag = "div", className = "", children, delay = 0, variant = "reveal" }: { as?: ElementType; className?: string; children: ReactNode; delay?: number; variant?: "reveal" | "clip-reveal" | "draw" }) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  return <Tag ref={ref} className={`${variant} ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>;
}

/** Headline with line-by-line reveal. Wrap the italic word with *word*. */
export function Headline({ lines, as: Tag = "h2", className = "" }: { lines: string[]; as?: ElementType; className?: string }) {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  return (
    <Tag ref={ref} className={`${inView ? "in" : ""} ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask"><span style={{ transitionDelay: `${i * 120}ms` }}>
          {l.split(/(\*[^*]+\*)/).map((part, j) => part.startsWith("*") ? <em key={j} className="em-gold">{part.slice(1, -1)}</em> : part)}
        </span></span>
      ))}
    </Tag>
  );
}

export function Counter({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf = 0; const start = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - start) / 1800); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref} className={`num ${className}`}>{v}{suffix}</span>;
}

export function Eyebrow({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "navy" }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${tone === "gold" ? "text-champagne" : "text-navy"}`}>
      <span className={`h-px w-8 ${tone === "gold" ? "bg-champagne" : "bg-champagne-deep"}`} />{children}
    </p>
  );
}

/** Magnetic wrapper for CTAs */
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className={`${className.includes("hidden") ? "" : "inline-block "}transition-transform duration-500 ease-[var(--ease-lux)] ${className}`}
      onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); ref.current!.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`; }}
      onMouseLeave={() => { ref.current!.style.transform = ""; }}
    >{children}</span>
  );
}

/** Champagne cursor spotlight for dark sections */
export function Spotlight({ as: Tag = "section", className = "", children, id }: { as?: ElementType; className?: string; children: ReactNode; id?: string }) {
  return (
    <Tag id={id} className={`spotlight ${className}`} onMouseMove={(e: React.MouseEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}>
      {children}
    </Tag>
  );
}

/** Blueprint line drawing that draws itself on scroll */
export function Blueprint({ className = "" }: { className?: string }) {
  return (
    <Reveal variant="draw" className={`pointer-events-none absolute ${className}`}>
      <svg viewBox="0 0 400 500" fill="none" stroke="var(--champagne)" strokeWidth="0.6" opacity="0.35" className="h-full w-full">
        <path pathLength={1} d="M40 480 V200 A160 160 0 0 1 360 200 V480" />
        <path pathLength={1} d="M80 480 V210 A120 120 0 0 1 320 210 V480" />
        <line pathLength={1} x1="0" y1="480" x2="400" y2="480" />
        <line pathLength={1} x1="200" y1="40" x2="200" y2="480" />
        <line pathLength={1} x1="80" y1="330" x2="320" y2="330" />
        <circle pathLength={1} cx="200" cy="200" r="40" />
      </svg>
    </Reveal>
  );
}

/* ---------- Icons (thin line, champagne) ---------- */
const I = (d: ReactNode) => ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>{d}</svg>
);
export const IconPhone = I(<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" />);
export const IconWhatsApp = I(<><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6Z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2Z" /></>);
export const IconArrow = I(<path d="M5 12h14M13 6l6 6-6 6" />);
export const IconMail = I(<><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></>);
export const IconPin = I(<><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>);
export const IconSearch = I(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>);
export const IconPlay = I(<><circle cx="12" cy="12" r="9" /><path d="m10 8.5 5 3.5-5 3.5Z" /></>);
export const IconDownload = I(<path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />);
export const IconClose = I(<path d="M6 6l12 12M18 6 6 18" />);
export const IconCompass = I(<><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5Z" /></>);
export const IconLayers = I(<><path d="m12 3 9 5-9 5-9-5Z" /><path d="m3 13 9 5 9-5" /></>);
export const IconShield = I(<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" /><path d="m9 12 2 2 4-4" /></>);
export const IconKey = I(<><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9m-4 4 3 3" /></>);
export const IconArch = I(<path d="M5 21V10a7 7 0 0 1 14 0v11M9 21v-8a3 3 0 0 1 6 0v8M3 21h18" />);

/* ---------- Logo ---------- */
export function Logo({ tone = "light" }: { tone?: "light" | "navy" }) {
  const c = tone === "light" ? "text-pearl" : "text-navy";
  return (
    <span className={`flex items-center gap-2.5 ${c}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
        <path d="M4 30V14a12 12 0 0 1 24 0v16" className={tone === "light" ? "stroke-champagne" : ""} />
        <path d="M11 30V16a5 5 0 0 1 10 0v14" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl tracking-[0.18em]">LIVMORE</span>
        <span className="block text-[0.5rem] font-semibold tracking-[0.42em] opacity-70">REALTORS LLP</span>
      </span>
    </span>
  );
}

/* ---------- Header ---------- */
const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "For Investors", href: "/investors" },
  { label: "Blog", href: "/#insights" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${pathname === "/contact" ? "bg-ink border-b border-champagne/20" : scrolled || open ? "glass border-x-0 border-t-0" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-[var(--space-gutter)] py-4">
        <Link to="/" aria-label="Livmore Realtors home"><Logo /></Link>
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-8 text-[0.8rem] tracking-wide text-pearl/80">
            {NAV.map((n) => <li key={n.label}>{n.label === "About" || n.label === "Services" || n.label === "For Investors" || n.label === "Contact" ? <Link to={n.label === "About" ? "/about" : n.label === "Services" ? "/services" : n.label === "For Investors" ? "/investors" : "/contact"} aria-current={pathname === n.href ? "page" : undefined} className={`transition-colors hover:text-champagne ${pathname === n.href ? "border-b border-champagne pb-2" : ""}`}>{n.label}</Link> : <a href={n.href} className="transition-colors hover:text-champagne">{n.label}</a>}</li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-5">
          <a href={`tel:${PHONE_TEL}`} className="hidden items-center gap-2 text-sm text-pearl/85 hover:text-champagne lg:flex"><IconPhone className="h-4 w-4 text-champagne" />{PHONE}</a>
          <Magnetic className="hidden sm:inline-block"><Link to="/contact" className="btn-foil !py-3">Let's Talk</Link></Magnetic>
          <button className="text-pearl xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="block h-px w-7 bg-current" /><span className="mt-2 block h-px w-5 bg-champagne" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[var(--hairline)] px-[var(--space-gutter)] pb-8 pt-4 xl:hidden">
          <ul className="space-y-1">
            {NAV.map((n) => <li key={n.label}>{n.label === "About" || n.label === "Services" || n.label === "For Investors" || n.label === "Contact" ? <Link to={n.label === "About" ? "/about" : n.label === "Services" ? "/services" : n.label === "For Investors" ? "/investors" : "/contact"} onClick={() => setOpen(false)} aria-current={pathname === n.href ? "page" : undefined} className={`block py-2 font-display text-3xl ${pathname === n.href ? "text-champagne" : "text-pearl"}`}>{n.label}</Link> : <a onClick={() => setOpen(false)} href={n.href} className="block py-2 font-display text-3xl text-pearl">{n.label}</a>}</li>)}
          </ul>
        </nav>
      )}
    </header>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const [sub, setSub] = useState(false);
  return (
    <footer className="mesh grain overflow-hidden pb-28 pt-24 md:pb-12">
      <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-8 max-w-sm font-display text-3xl leading-tight text-pearl">Pune's most trusted name in <em className="em-gold">modern</em> living.</p>
            <p className="eyebrow mt-8 text-champagne">MahaRERA · {RERA}</p>
          </div>
          <div className="space-y-4 text-sm text-pearl/75 md:col-span-4">
            <p className="eyebrow text-champagne">Visit</p>
            <address className="not-italic leading-relaxed">Office No. 1305, Nandan Probiz,<br />Baner-Balewadi Road, Pune 411045</address>
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2 hover:text-champagne"><IconPhone className="h-4 w-4 text-champagne" />{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-champagne"><IconMail className="h-4 w-4 text-champagne" />{EMAIL}</a>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-champagne">Quiet updates, monthly</p>
            {sub ? <p className="mt-5 text-sm text-pearl/80">Thank you. You're on the list.</p> : (
              <form className="mt-3 flex items-end gap-3 text-pearl" onSubmit={(e) => { e.preventDefault(); setSub(true); }}>
                <label className="sr-only" htmlFor="nl">Email</label>
                <input id="nl" type="email" required placeholder="Your email" className="field" />
                <button aria-label="Subscribe" className="pb-3 text-champagne"><IconArrow /></button>
              </form>
            )}
            <ul className="mt-10 flex gap-5 text-xs tracking-widest text-pearl/70">
              {["Facebook", "Instagram", "LinkedIn", "YouTube"].map((s) => <li key={s}><a href="#" className="hover:text-champagne">{s}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-[var(--hairline)] pt-6 text-xs text-pearl/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Livmore Realtors LLP. All rights reserved.</p>
          <p className="flex gap-6"><Link to="/privacy" className="hover:text-champagne">Privacy Policy</Link><button type="button" onClick={() => window.dispatchEvent(new Event("livmore-cookie-settings"))} className="hover:text-champagne">Cookie settings</button><a href="#" className="hover:text-champagne">Terms</a></p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Mobile bar + desktop WhatsApp ---------- */
export function ContactDock({ hideMobile = false }: { hideMobile?: boolean }) {
  return (
    <>
      {!hideMobile && (
        <nav aria-label="Quick contact" className="glass fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 overflow-hidden rounded-full text-pearl md:hidden">
          <a href={`tel:${PHONE_TEL}`} className="flex items-center justify-center gap-2 py-3.5 text-xs font-semibold tracking-widest uppercase"><IconPhone className="h-4 w-4 text-champagne" />Call</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 border-x border-[var(--hairline)] py-3.5 text-xs font-semibold tracking-widest uppercase"><IconWhatsApp className="h-4 w-4 text-champagne" />WhatsApp</a>
          <a href="#enquire" className="btn-foil !rounded-none !px-2 !py-3.5 !text-xs">Enquire</a>
        </nav>
      )}
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="glass fixed bottom-8 right-8 z-40 hidden h-13 w-13 items-center justify-center rounded-full p-3.5 text-champagne transition-transform duration-500 hover:scale-110 md:flex">
        <IconWhatsApp className="h-6 w-6" />
      </a>
    </>
  );
}

/* ---------- Lead form (max 3 fields) ---------- */
const CODES = [
  { c: "+91", l: "IN +91" }, { c: "+1", l: "US +1" }, { c: "+971", l: "AE +971" }, { c: "+65", l: "SG +65" }, { c: "+44", l: "UK +44" },
];
declare global { interface Window { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void } }

export function LeadForm({ tone = "dark", cta = "Request a call back", source = "site" }: { tone?: "dark" | "light"; cta?: string; source?: string }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [persona, setPersona] = useState("");
  const [touched, setTouched] = useState<{ name?: boolean; phone?: boolean; persona?: boolean }>({});
  const [done, setDone] = useState(false);
  const [utm, setUtm] = useState<Record<string, string>>({});
  useEffect(() => {
    const p = new URLSearchParams(window.location.search); const o: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"].forEach((k) => { const v = p.get(k); if (v) o[k] = v; });
    setUtm(o);
  }, []);
  const errs = {
    name: name.trim().length < 2 ? "Please share your name" : "",
    phone: !/^\d{7,12}$/.test(phone.replace(/\s/g, "")) ? "Enter a valid number" : "",
    persona: !persona ? "Choose one" : "",
  };
  const valid = !errs.name && !errs.phone && !errs.persona;
  const text = tone === "dark" ? "text-pearl" : "text-navy";
  const err = tone === "dark" ? "text-champagne-light" : "text-navy";

  if (done) return (
    <div className={`py-6 ${text}`} role="status">
      <p className="eyebrow text-champagne-deep">Received</p>
      <p className="mt-3 font-display text-3xl">Thank you, {name.split(" ")[0]}.</p>
      <p className="mt-2 text-sm opacity-75">An advisor will call you within one working day, at a time that suits your time zone.</p>
    </div>
  );

  return (
    <form
      noValidate
      className={`space-y-5 ${text}`}
      onSubmit={(e) => {
        e.preventDefault(); setTouched({ name: true, phone: true, persona: true });
        if (!valid) return;
        const payload = { name, phone: `${code}${phone}`, persona, source, ...utm };
        window.fbq?.("track", "Lead", { content_category: persona });
        window.gtag?.("event", "generate_lead", { persona, source });
        console.info("lead", payload);
        setDone(true);
      }}
    >
      {Object.entries(utm).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div>
        <label className="eyebrow opacity-70" htmlFor={`n-${source}`}>Name</label>
        <input id={`n-${source}`} className="field" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => setTouched({ ...touched, name: true })} autoComplete="name" placeholder="Your full name" aria-invalid={touched.name && !!errs.name} />
        {touched.name && errs.name && <p className={`mt-1 text-xs ${err}`}>{errs.name}</p>}
      </div>
      <div>
        <label className="eyebrow opacity-70" htmlFor={`p-${source}`}>Phone</label>
        <div className="flex gap-3">
          <select aria-label="Country code" value={code} onChange={(e) => setCode(e.target.value)} className="field !w-24 shrink-0 bg-transparent [&>option]:text-navy">
            {CODES.map((c) => <option key={c.c} value={c.c}>{c.l}</option>)}
          </select>
          <input id={`p-${source}`} inputMode="tel" className="field" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d\s]/g, ""))} onBlur={() => setTouched({ ...touched, phone: true })} autoComplete="tel-national" placeholder="Mobile number" aria-invalid={touched.phone && !!errs.phone} />
        </div>
        {touched.phone && errs.phone && <p className={`mt-1 text-xs ${err}`}>{errs.phone}</p>}
      </div>
      <fieldset>
        <legend className="eyebrow opacity-70">I am a…</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Homebuyer", "Investor", "NRI"].map((p) => (
            <button type="button" key={p} onClick={() => { setPersona(p); setTouched({ ...touched, persona: true }); }} aria-pressed={persona === p}
              className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wider transition-all duration-500 ${persona === p ? "border-champagne bg-champagne text-ink" : "border-current/25 hover:border-champagne"}`}>{p}</button>
          ))}
        </div>
        {touched.persona && errs.persona && <p className={`mt-1 text-xs ${err}`}>{errs.persona}</p>}
      </fieldset>
      <button type="submit" className="btn-foil w-full">{cta}<IconArrow className="h-4 w-4" /></button>
      <p className="text-[0.7rem] opacity-60">No spam. Your details stay with Livmore.</p>
    </form>
  );
}

/* ---------- Project card ---------- */
export function ProjectCard({ p, tone = "light", onEnquire }: { p: Project; tone?: "light" | "dark"; onEnquire?: () => void }) {
  const dark = tone === "dark";
  return (
    <article className={`group ${dark ? "text-pearl" : "text-navy"}`}>
      <Link to="/projects/$slug" params={{ slug: p.slug }} viewTransition className="arch-frame block">
        <div className="arch img-grade relative aspect-[4/5]">
          <img src={p.image} alt={`${p.name}, ${p.location}`} loading="lazy" width={896} height={1152} style={{ viewTransitionName: `project-${p.slug}` }} className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-[1.06]" />
          <span className="chip absolute left-1/2 top-[22%] z-[2] -translate-x-1/2">{p.status}</span>
          {p.sample && <span className="absolute right-4 bottom-4 z-[2] text-[0.6rem] tracking-[0.25em] text-pearl/70 uppercase">Sample listing</span>}
          <div className="absolute inset-x-0 bottom-0 z-[2] translate-y-4 p-6 text-pearl opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="text-xs tracking-wider text-pearl/80">Possession · {p.possession}</p>
          </div>
        </div>
      </Link>
      <div className="mt-6 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-2xl leading-tight md:text-3xl">{p.name}</h3>
          <p className={`mt-1 flex items-center gap-1.5 text-sm ${dark ? "text-pearl/70" : "text-navy/70"}`}><IconPin className={`h-3.5 w-3.5 ${dark ? "text-champagne" : "text-champagne-deep"}`} />{p.location} · {p.configLabel}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className={`eyebrow ${dark ? "text-pearl/60" : "text-navy/60"}`}>Starting</p>
          <p className={`num text-2xl ${dark ? "text-champagne" : "text-navy"}`}>{formatPrice(p)}</p>
        </div>
      </div>
      <div className={`mt-5 flex items-center gap-6 border-t pt-4 text-xs font-semibold tracking-widest uppercase ${dark ? "border-[var(--hairline)]" : ""}`}>
        <Link to="/projects/$slug" params={{ slug: p.slug }} viewTransition className="flex items-center gap-2 hover:gap-3 transition-all">View Details <IconArrow className={`h-4 w-4 ${dark ? "text-champagne" : "text-champagne-deep"}`} /></Link>
        {onEnquire && <button onClick={onEnquire} className="opacity-70 hover:opacity-100">Enquire</button>}
      </div>
    </article>
  );
}

export function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`relative py-[var(--space-section)] ${className}`}><div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">{children}</div></section>;
}
