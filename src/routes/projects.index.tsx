import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { projects, type Category, type Status } from "@/data/projects";
import { Reveal, Headline, Eyebrow, LeadForm, ProjectCard, Section, Spotlight, IconSearch, IconClose, IconPin, IconArrow } from "@/components/lux";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects in Pune — Residential, Commercial & Land | Livmore" },
      { name: "description", content: "Browse premium residential, commercial, pre-leased and industrial projects across Pune from ₹78 lakh to ₹5 crore." },
      { property: "og:title", content: "Livmore Projects — Precision-matched spaces in Pune" },
      { property: "og:description", content: "Residential, commercial, pre-leased and land deals across Pune." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

const CATS: Category[] = ["Residential", "Commercial", "Land & Industrial", "Pre-leased"];
const LOCS = ["Narhe", "Baner", "Balewadi", "Hinjewadi", "Ranjangaon", "Chakan", "Talegaon"];
const CONFIGS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "Office", "Showroom"];
const STATUSES: Status[] = ["Open for Booking", "Under Construction", "Sold Out"];
const MIN = 78, MAX = 500;
const lakh = (v: number) => (v >= 100 ? `₹${(v / 100).toFixed(v % 100 ? 2 : 0)}Cr` : `₹${v}L`);

function Projects() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("");
  const [loc, setLoc] = useState<string>("");
  const [cfg, setCfg] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [lo, setLo] = useState(MIN);
  const [hi, setHi] = useState(MAX);
  const [view, setView] = useState<"grid" | "list" | "map">("grid");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [enquire, setEnquire] = useState<string | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setCat(p.get("cat") ?? ""); setLoc((p.get("loc") ?? "").split(",")[0] ?? "");
    const mn = Number(p.get("min")), mx = Number(p.get("max"));
    if (mn >= MIN && mn < MAX) setLo(mn);
    if (mx > MIN && mx <= MAX) setHi(mx);
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const results = useMemo(() => {
    const r = projects.filter((p) =>
      (!q || `${p.name} ${p.location}`.toLowerCase().includes(q.toLowerCase())) &&
      (!cat || p.category === cat) && (!loc || p.location === loc) && (!cfg || p.config.includes(cfg)) && (!status || p.status === status) &&
      (p.priceFromLakh == null || (p.priceFromLakh >= lo && p.priceFromLakh <= hi)));
    if (sort === "price") r.sort((a, b) => (a.priceFromLakh ?? 1e9) - (b.priceFromLakh ?? 1e9));
    if (sort === "possession") r.sort((a, b) => a.possession.localeCompare(b.possession));
    return r;
  }, [q, cat, loc, cfg, status, lo, hi, sort]);

  const chips = [
    q && { k: "q", l: `"${q}"`, x: () => setQ("") },
    cat && { k: "cat", l: cat, x: () => setCat("") },
    loc && { k: "loc", l: loc, x: () => setLoc("") },
    cfg && { k: "cfg", l: cfg, x: () => setCfg("") },
    status && { k: "st", l: status, x: () => setStatus("") },
    (lo !== MIN || hi !== MAX) && { k: "b", l: `${lakh(lo)} – ${lakh(hi)}`, x: () => { setLo(MIN); setHi(MAX); } },
  ].filter(Boolean) as { k: string; l: string; x: () => void }[];
  const clear = () => chips.forEach((c) => c.x());

  const sel = "field !py-2 bg-transparent text-sm text-navy [&>option]:text-navy";

  return (
    <>
      <Spotlight as="section" className="mesh grain pt-36 pb-20">
        <div className="relative z-[2] mx-auto max-w-[1440px] px-[var(--space-gutter)]">
          <Reveal><Eyebrow>Projects · Pune</Eyebrow></Reveal>
          <Headline as="h1" className="mt-5 max-w-4xl text-5xl md:text-7xl" lines={["Precision-matched spaces", "for every *vision*."]} />
          <Reveal delay={300}><p className="mt-6 max-w-md text-pearl/70">Curated homes, commercial and land deals from ₹78 lakh to ₹5 crore.</p></Reveal>
        </div>
      </Spotlight>

      <div className="sticky top-[72px] z-30 border-b bg-background/90 backdrop-blur-xl">
        <div className="mx-auto max-w-[1440px] px-[var(--space-gutter)] py-4">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4 xl:grid-cols-[1.4fr_repeat(4,1fr)_1.4fr]">
            <label className="col-span-2 flex items-center gap-2 md:col-span-4 xl:col-span-1">
              <IconSearch className="h-4 w-4 shrink-0 text-champagne-deep" />
              <span className="sr-only">Search</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Project, area, developer" className="field !py-2 text-sm text-navy" />
            </label>
            <select aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)} className={sel}><option value="">Category</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
            <select aria-label="Location" value={loc} onChange={(e) => setLoc(e.target.value)} className={sel}><option value="">Location</option>{LOCS.map((c) => <option key={c}>{c}</option>)}</select>
            <select aria-label="Configuration" value={cfg} onChange={(e) => setCfg(e.target.value)} className={sel}><option value="">Configuration</option>{CONFIGS.map((c) => <option key={c}>{c}</option>)}</select>
            <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className={sel}><option value="">Status</option>{STATUSES.map((c) => <option key={c}>{c}</option>)}</select>
            <div className="col-span-2 md:col-span-4 xl:col-span-1">
              <div className="flex justify-between text-xs text-navy/70"><span className="eyebrow">Budget</span><span className="num text-sm text-navy">{lakh(lo)} – {lakh(hi)}</span></div>
              <div className="relative mt-2 h-5">
                <div className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-border" />
                <div className="absolute top-1/2 h-px -translate-y-1/2 lux-budget-track bg-champagne-deep" style={{ left: `${((lo - MIN) / (MAX - MIN)) * 100}%`, right: `${100 - ((hi - MIN) / (MAX - MIN)) * 100}%` }} />
                <input aria-label="Minimum budget" type="range" min={MIN} max={MAX} step={2} value={lo} onChange={(e) => setLo(Math.min(+e.target.value, hi - 20))} className="lux-range absolute inset-0 w-full" />
                <input aria-label="Maximum budget" type="range" min={MIN} max={MAX} step={2} value={hi} onChange={(e) => setHi(Math.max(+e.target.value, lo + 20))} className="lux-range absolute inset-0 w-full" />
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <p className="mr-2 text-sm text-navy"><span className="num text-lg">{results.length}</span> results</p>
              {chips.map((c) => (
                <button key={c.k} onClick={c.x} className="flex items-center gap-1.5 rounded-full border border-navy/20 px-3 py-1 text-xs text-navy hover:border-navy">{c.l}<IconClose className="h-3 w-3" /></button>
              ))}
              {chips.length > 1 && <button onClick={clear} className="text-xs text-navy underline underline-offset-4">Clear all</button>}
            </div>
            <div className="flex items-center gap-4">
              <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="hidden bg-transparent text-xs text-navy sm:block"><option value="featured">Featured</option><option value="price">Price</option><option value="possession">Possession</option></select>
              <div className="flex rounded-full border p-0.5 text-xs" role="tablist" aria-label="View">
                {(["grid", "list", "map"] as const).map((v) => (
                  <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={`rounded-full px-3 py-1.5 capitalize transition-colors ${view === v ? "bg-navy text-pearl" : "text-navy"}`}>{v}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Section className="bg-background !pt-16">
        {loading ? (
          <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse"><div className="arch aspect-[4/5] bg-navy-tint" /><div className="mt-6 h-6 w-2/3 bg-navy-tint" /><div className="mt-3 h-4 w-1/3 bg-navy-tint" /></div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="mx-auto max-w-xl py-16 text-center">
            <h2 className="text-4xl text-navy md:text-5xl">No match yet.</h2>
            <p className="mt-4 text-muted-foreground">Tell us what you want and we'll find it.</p>
            <div className="mt-10 text-left"><LeadForm tone="light" source="projects-empty" cta="Find it for me" /></div>
          </div>
        ) : view === "map" ? (
          <MapView items={results} />
        ) : view === "list" ? (
          <ul className="divide-y border-y">
            {results.map((p) => (
              <li key={p.slug} className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-6 py-6 md:grid-cols-[120px_minmax(0,1fr)_auto_auto]">
                <div className="arch aspect-[4/5]"><img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" /></div>
                <div className="min-w-0">
                  <p className="eyebrow text-champagne-deep">{p.status}</p>
                  <h3 className="mt-1 truncate text-2xl text-navy md:text-3xl">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.location} · {p.configLabel} · Possession {p.possession}</p>
                </div>
                <p className="num col-span-2 text-2xl text-navy md:col-span-1">{p.priceFromLakh ? lakh(p.priceFromLakh) : "₹__ onwards"}</p>
                <div className="col-span-2 flex gap-3 md:col-span-1">
                  <Link to="/projects/$slug" params={{ slug: p.slug }} viewTransition className="btn-navy">Details</Link>
                  <button onClick={() => setEnquire(p.name)} className="rounded-full border border-navy/25 px-5 text-xs font-semibold tracking-widest text-navy uppercase">Enquire</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 120}><ProjectCard p={p} onEnquire={() => setEnquire(p.name)} /></Reveal>)}
          </div>
        )}
      </Section>

      <section className="bg-navy-tint py-14">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-[var(--space-gutter)] md:grid-cols-[auto_1fr] md:items-center">
          <p className="eyebrow text-navy">Also available through Livmore</p>
          <ul className="grid gap-4 sm:grid-cols-3">
            {["Land & industrial deals", "Partner-developer residential inventory", "Pre-leased commercial assets"].map((x) => (
              <li key={x} className="border-l border-champagne-deep pl-4 font-display text-xl text-navy">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <Spotlight as="section" id="enquire" className="premium-cta surface-ink grain py-[var(--space-section)]">
        <div className="relative z-[2] mx-auto grid max-w-[1440px] gap-14 px-[var(--space-gutter)] lg:grid-cols-2">
          <Headline className="text-5xl md:text-6xl" lines={["Let us walk you", "*through* it."]} />
          <div className="glass rounded-sm p-8 md:p-10"><p className="eyebrow mb-6 text-champagne">Book a consultation</p><LeadForm source="projects-bottom" cta="Book a consultation" /></div>
        </div>
      </Spotlight>

      {enquire && (
        <div role="dialog" aria-modal aria-label={`Enquire about ${enquire}`} className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/70 backdrop-blur-sm md:items-center" onClick={() => setEnquire(null)}>
          <div className="surface-ink w-full max-w-md rounded-t-2xl border border-[var(--hairline)] p-8 md:rounded-sm" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-start justify-between gap-4"><div><p className="eyebrow text-champagne">Enquire</p><h2 className="mt-2 text-3xl">{enquire}</h2></div><button aria-label="Close" onClick={() => setEnquire(null)}><IconClose /></button></div>
            <LeadForm source={`card-${enquire}`} />
          </div>
        </div>
      )}
    </>
  );
}

const PINS: Record<string, [number, number]> = { Narhe: [42, 72], Baner: [30, 38], Balewadi: [26, 32], Hinjewadi: [14, 30], Ranjangaon: [88, 28], Chakan: [62, 12], Talegaon: [8, 14] };
function MapView({ items }: { items: typeof projects }) {
  return (
    <div className="surface-navy arch-frame relative aspect-[4/3] overflow-hidden rounded-sm md:aspect-[16/8]">
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-40" aria-hidden>
        <path d="M0 40 Q30 30 50 42 T100 34" stroke="var(--champagne)" strokeWidth="0.15" fill="none" />
        <path d="M10 0 Q30 30 40 60" stroke="var(--pearl)" strokeWidth="0.1" fill="none" />
        <path d="M60 0 Q55 30 70 60" stroke="var(--pearl)" strokeWidth="0.1" fill="none" />
      </svg>
      {items.map((p) => { const [x, y] = PINS[p.location] ?? [50, 50]; return (
        <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group absolute -translate-x-1/2 -translate-y-full" style={{ left: `${x}%`, top: `${y + 10}%` }}>
          <IconPin className="h-7 w-7 text-champagne" />
          <span className="glass absolute left-1/2 top-0 hidden -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full px-3 py-1 text-xs text-pearl group-hover:block">{p.name}</span>
        </Link>
      ); })}
      <p className="eyebrow absolute bottom-4 left-4 text-pearl/60">Stylised map · Pune</p>
      <Link to="/" className="sr-only">Home<IconArrow /></Link>
    </div>
  );
}
