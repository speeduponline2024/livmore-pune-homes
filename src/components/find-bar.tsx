import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "@tanstack/react-router";
import { projects, WHATSAPP, type Project } from "@/data/projects";
import { Magnetic, IconSearch, IconWhatsApp, IconPin, IconClose } from "@/components/lux";

/* ---------- icons (thin line, local to the bar) ---------- */
const L = (d: ReactNode) => ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>{d}</svg>
);
const IHome = L(<><path d="M4 11 12 4l8 7" /><path d="M6 10v10h12V10" /></>);
const IBuilding = L(<><rect x="5" y="3" width="14" height="18" /><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M10 21v-3h4v3" /></>);
const IVilla = L(<><path d="M3 12 9 7l6 5M15 9l3-2 3 2M5 11v9h8v-9M15 11v9h5v-9" /></>);
const IOffice = L(<><rect x="4" y="7" width="16" height="13" /><path d="M9 7V4h6v3M4 12h16" /></>);
const IShop = L(<><path d="M4 9 5.5 4h13L20 9M4 9h16v11H4zM9 20v-6h6v6" /></>);
const IPlot = L(<><path d="m3 17 6-3 6 3 6-3V7l-6 3-6-3-6 3Z" /><path d="M9 7v7m6-4v7" /></>);
const IFactory = L(<><path d="M3 20V10l5 3v-3l5 3v-3l5 3V4h3v16Z" /></>);
const IKeyDoc = L(<><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7m-7 4h5" /></>);
const IAny = L(<><circle cx="12" cy="12" r="8" /><path d="M8 12h8" /></>);
const ICoin = L(<><path d="M7 5h10M7 9h10M10 5c4 0 4 8 0 8H7l7 6" /></>);
const IChevron = L(<path d="m6 9 6 6 6-6" />);
const ICheck = L(<path d="m5 12 4 4 10-10" />);
const IShieldCheck = L(<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" /><path d="m9 12 2 2 4-4" /></>);
const IChart = L(<><path d="M4 20h16" /><path d="m5 16 5-5 3 3 6-7" /><path d="M15 7h4v4" /></>);
const IGlobe = L(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>);

/* ---------- data ---------- */
type Tab = "Residential" | "Commercial" | "Land & Industrial";
const TABS: Tab[] = ["Residential", "Commercial", "Land & Industrial"];
type TypeKey = "Apartment" | "Villa / Row house" | "Office" | "Showroom" | "Plot / Land" | "Industrial" | "Pre-leased";
const TYPE_ICON: Record<TypeKey, ReturnType<typeof L>> = { Apartment: IBuilding, "Villa / Row house": IVilla, Office: IOffice, Showroom: IShop, "Plot / Land": IPlot, Industrial: IFactory, "Pre-leased": IKeyDoc };
const TYPES_BY_TAB: Record<Tab, TypeKey[]> = {
  Residential: ["Apartment", "Villa / Row house", "Pre-leased"],
  Commercial: ["Office", "Showroom", "Pre-leased"],
  "Land & Industrial": ["Plot / Land", "Industrial", "Pre-leased"],
};
const ALL_TYPES: TypeKey[] = ["Apartment", "Villa / Row house", "Office", "Showroom", "Plot / Land", "Industrial", "Pre-leased"];
const AREAS = ["Baner", "Narhe", "Balewadi", "Hinjewadi", "Wakad", "Kharadi", "Chakan", "Talegaon", "Ranjangaon"];
const MIN = 78, MAX = 500;
const PRESETS: Record<Tab, { l: string; r: [number, number] }[]> = {
  Residential: [{ l: "Under ₹1Cr", r: [78, 100] }, { l: "₹1–2Cr", r: [100, 200] }, { l: "₹2–3.5Cr", r: [200, 350] }, { l: "₹3.5Cr+", r: [350, 500] }],
  Commercial: [{ l: "Under ₹1Cr", r: [78, 100] }, { l: "₹1–2Cr", r: [100, 200] }, { l: "₹2–3.5Cr", r: [200, 350] }, { l: "₹3.5Cr+", r: [350, 500] }],
  "Land & Industrial": [{ l: "Under ₹2Cr", r: [78, 200] }, { l: "₹2–3.5Cr", r: [200, 350] }, { l: "₹3.5Cr+", r: [350, 500] }, { l: "Full range", r: [78, 500] }],
};
const HIST = [3, 5, 8, 7, 9, 6, 5, 6, 4, 4, 3, 3, 2, 3, 2, 2, 1, 2, 1, 1];

export const inr = (v: number) => (v >= 100 ? `₹${(v / 100).toFixed(2).replace(/\.?0+$/, "")}Cr` : `₹${v}L`);

const typeMatch = (p: Project, t: TypeKey) => {
  switch (t) {
    case "Apartment": return p.config.some((c) => c.includes("BHK"));
    case "Villa / Row house": return false;
    case "Office": return p.config.includes("Office");
    case "Showroom": return p.config.includes("Showroom");
    case "Plot / Land": case "Industrial": return p.category === "Land & Industrial";
    case "Pre-leased": return p.category === "Pre-leased";
  }
};
const tabMatch = (p: Project, tab: Tab) => p.category === tab || (p.category === "Pre-leased" && tab !== "Land & Industrial");

interface F { tab: Tab; type: TypeKey | null; locs: string[]; lo: number; hi: number }
export function countMatches(f: F) {
  return projects.filter((p) =>
    (f.type ? typeMatch(p, f.type) : tabMatch(p, f.tab)) &&
    (!f.locs.length || f.locs.includes(p.location)) &&
    (p.priceFromLakh == null || (p.priceFromLakh >= f.lo && p.priceFromLakh <= f.hi)),
  ).length;
}

/* ---------- main ---------- */
type Field = "type" | "loc" | "budget";

export function FindBar() {
  const [f, setF] = useState<F>({ tab: "Residential", type: null, locs: [], lo: MIN, hi: MAX });
  const [open, setOpen] = useState<Field | null>(null);
  const [sheet, setSheet] = useState(false);
  const [docked, setDocked] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const anchor = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const count = useMemo(() => countMatches(f), [f]);

  useEffect(() => {
    const el = anchor.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (!e) return; const past = !e.isIntersecting && e.boundingClientRect.top < 0; setDocked(past); if (!past) setDockOpen(false); });
    io.observe(el); return () => io.disconnect();
  }, []);

  const search = () => {
    setLoading(true); setOpen(null);
    const p = new URLSearchParams();
    p.set("cat", f.type === "Pre-leased" ? "Pre-leased" : f.tab);
    if (f.type) p.set("type", f.type);
    if (f.locs.length) p.set("loc", f.locs.join(","));
    if (f.lo !== MIN) p.set("min", String(f.lo));
    if (f.hi !== MAX) p.set("max", String(f.hi));
    setTimeout(() => navigate({ href: `/projects?${p.toString()}` }), 650);
  };

  const shared = { f, setF, open, setOpen, count, loading, search };

  return (
    <div ref={anchor} className="fb-enter">
      {/* desktop / tablet */}
      <div className="hidden md:block">
        <Tabs tab={f.tab} onTab={(tab) => setF((s) => ({ ...s, tab, type: s.type && TYPES_BY_TAB[tab].includes(s.type) ? s.type : null }))} />
        <Bar {...shared} id="hero" />
      </div>
      {/* mobile pill */}
      <button onClick={() => setSheet(true)} className="fb-shell flex h-14 w-full items-center gap-3 rounded-full px-6 text-left text-pearl md:hidden">
        <IconSearch className="h-5 w-5 text-champagne" />
        <span className="flex-1 font-display text-xl">Find your property</span>
        <span className="text-xs tracking-[0.2em] text-pearl/60 uppercase"><span className="text-champagne">{count}</span> match</span>
      </button>
      <TrustRow />

      {sheet && createPortal(<Sheet {...shared} onClose={() => setSheet(false)} />, document.body)}

      {/* docked compact */}
      {mounted && createPortal(<div className={`fixed inset-x-0 bottom-6 z-40 hidden px-[var(--space-gutter)] transition-all duration-500 ease-[var(--ease-lux)] md:block ${docked ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`} aria-hidden={!docked}>
        <div className="mx-auto max-w-[1100px]">
          {dockOpen ? (
            <Bar {...shared} id="dock" compact />
          ) : (
            <button tabIndex={docked ? 0 : -1} onClick={() => setDockOpen(true)} className="fb-shell mx-auto flex h-12 items-center gap-4 rounded-full px-5 text-sm text-pearl">
              <IconSearch className="h-4 w-4 text-champagne" />
              <span>{f.type ?? f.tab}</span><Dot />
              <span>{f.locs.length ? f.locs.join(", ") : "All Pune"}</span><Dot />
              <span className="num">{inr(f.lo)} – {inr(f.hi)}</span>
              <span className="ml-2 text-xs tracking-[0.2em] text-champagne uppercase">{count} match</span>
            </button>
          )}
        </div>
      </div>, document.body)}
    </div>
  );
}

const Dot = () => <span className="h-1 w-1 rounded-full bg-champagne/70" aria-hidden />;

function Tabs({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  const i = TABS.indexOf(tab);
  return (
    <div role="tablist" aria-label="Property category" className="fb-shell relative mb-4 grid w-full grid-cols-3 rounded-full p-1 md:inline-grid md:w-auto">
      <span className="absolute inset-y-1 left-1 rounded-full bg-champagne/15 ring-1 ring-champagne/50 transition-transform duration-500 ease-[var(--ease-lux)]" style={{ width: "calc((100% - 0.5rem) / 3)", transform: `translateX(${i * 100}%)` }} aria-hidden />
      {TABS.map((t) => (
        <button key={t} role="tab" aria-selected={t === tab} onClick={() => onTab(t)}
          onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const n = TABS[(i + (e.key === "ArrowRight" ? 1 : 2)) % 3]; if (n) onTab(n); } }}
          className={`fb-focus relative z-[1] rounded-full px-2 py-2.5 text-[0.6rem] md:px-5 md:py-2 md:text-[0.7rem] font-semibold tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-500 ${t === tab ? "text-champagne" : "text-pearl/60 hover:text-pearl"}`}>
          {t}
        </button>
      ))}
    </div>
  );
}

interface Shared { f: F; setF: React.Dispatch<React.SetStateAction<F>>; open: Field | null; setOpen: (v: Field | null) => void; count: number; loading: boolean; search: () => void }

function Bar({ f, setF, open, setOpen, count, loading, search, id, compact }: Shared & { id: string; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("pointerdown", down); return () => document.removeEventListener("pointerdown", down);
  }, [open, setOpen]);

  const fields: { k: Field; label: string; value: string; Icon: ReturnType<typeof L> }[] = [
    { k: "type", label: "Type", value: f.type ?? `Any ${f.tab === "Land & Industrial" ? "land" : f.tab.toLowerCase()}`, Icon: IHome },
    { k: "loc", label: "Location", value: f.locs.length ? (f.locs.length > 2 ? `${f.locs.slice(0, 2).join(", ")} +${f.locs.length - 2}` : f.locs.join(", ")) : "All Pune", Icon: IconPin },
    { k: "budget", label: "Budget", value: `${inr(f.lo)} – ${inr(f.hi)}`, Icon: ICoin },
  ];

  return (
    <div ref={ref} className={`fb-shell fb-bar relative grid grid-cols-[1fr_1fr_1.15fr_auto] items-center rounded-full p-1.5 ${open ? "is-active" : ""} ${compact ? "h-[72px]" : "h-[88px]"}`}>
      {fields.map((x, i) => (
        <div key={x.k} className={`fb-item relative h-full ${i ? "fb-divider" : ""}`} style={{ animationDelay: `${120 + i * 80}ms` }}>
          <button type="button" role="combobox" aria-haspopup="dialog" aria-expanded={open === x.k} aria-controls={`${id}-${x.k}`}
            onClick={() => setOpen(open === x.k ? null : x.k)}
            onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setOpen(x.k); requestAnimationFrame(() => focusFirst(`${id}-${x.k}`)); } if (e.key === "Escape") setOpen(null); }}
            className={`fb-field fb-focus flex h-full w-full items-center gap-3 rounded-full px-5 text-left transition-all duration-300 ${open === x.k ? "is-open" : open ? "opacity-70" : ""}`}>
            <x.Icon className="h-5 w-5 shrink-0 text-champagne" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.68rem] font-semibold tracking-[0.24em] text-champagne uppercase">{x.label}</span>
              <span className={`mt-0.5 block truncate text-pearl ${compact ? "text-base" : "text-lg"}`}>{x.value}</span>
            </span>
            <IChevron className={`h-4 w-4 shrink-0 text-pearl/60 transition-transform duration-300 ${open === x.k ? "rotate-180" : ""}`} />
          </button>
          {open === x.k && (
            <Panel id={`${id}-${x.k}`} label={x.label} wide={x.k === "budget"} align={i === 2 ? "right" : "left"} onEsc={() => setOpen(null)}>
              {x.k === "type" && <TypePanel f={f} setF={setF} />}
              {x.k === "loc" && <LocPanel f={f} setF={setF} />}
              {x.k === "budget" && <BudgetPanel f={f} setF={setF} />}
            </Panel>
          )}
        </div>
      ))}
      <div className="fb-item flex items-center gap-4 pl-3 pr-1" style={{ animationDelay: "360ms" }}>
        <MatchCount count={count} />
        <Magnetic>
          <button type="button" onClick={search} disabled={loading} className={`btn-foil fb-focus !rounded-full !px-7 tracking-[0.24em] uppercase ${compact ? "!h-[52px]" : "!h-[58px]"}`}>
            {loading ? <span className="fb-spin h-4 w-4 rounded-full border border-ink/30 border-t-ink" /> : <IconSearch className="h-4 w-4" />}
            {loading ? "Searching" : "Search"}
          </button>
        </Magnetic>
      </div>
    </div>
  );
}

function MatchCount({ count, center }: { count: number; center?: boolean }) {
  return (
    <p className={`hidden text-xs leading-snug text-pearl/70 lg:block ${center ? "text-center" : "max-w-[8.5rem] text-right"}`} aria-live="polite">
      {count ? <><span className="num text-base text-champagne">{count}</span> {count === 1 ? "property matches" : "properties match"}</> :
        <>No exact match. <a href={WHATSAPP} target="_blank" rel="noreferrer" className="text-champagne underline-offset-4 hover:underline">Talk to an advisor</a></>}
    </p>
  );
}

function focusFirst(id: string) {
  const el = document.getElementById(id);
  (el?.querySelector<HTMLElement>("[aria-selected='true'], input, [role='option']"))?.focus();
}

function Panel({ id, label, children, wide, align, onEsc }: { id: string; label: string; children: ReactNode; wide?: boolean; align: "left" | "right"; onEsc: () => void }) {
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") { e.stopPropagation(); onEsc(); (document.querySelector(`[aria-controls='${id}']`) as HTMLElement | null)?.focus(); return; }
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    if ((e.target as HTMLElement).tagName === "INPUT" && (e.target as HTMLInputElement).type === "range") return;
    const opts = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("[role='option']"));
    const i = opts.indexOf(document.activeElement as HTMLElement);
    if (!opts.length) return;
    e.preventDefault();
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    opts[(i + d + opts.length) % opts.length]?.focus();
  };
  return (
    <div id={id} role="dialog" aria-label={label} onKeyDown={onKey}
      className={`fb-panel absolute bottom-[calc(100%+14px)] z-30 rounded-[18px] p-5 ${align === "right" ? "right-0" : "left-0"} ${wide ? "w-[440px]" : "w-[380px]"}`}>
      {children}
    </div>
  );
}

type PP = { f: F; setF: Shared["setF"] };

function TypePanel({ f, setF }: PP) {
  const avail = TYPES_BY_TAB[f.tab];
  const list: (TypeKey | null)[] = [null, ...ALL_TYPES];
  return (
    <div role="listbox" aria-label="Property type" className="grid grid-cols-2 gap-2">
      {list.map((t) => {
        const Icon = t ? TYPE_ICON[t] : IAny; const sel = f.type === t; const dim = t && !avail.includes(t);
        return (
          <button key={t ?? "any"} type="button" role="option" aria-selected={sel}
            onClick={() => setF((s) => ({ ...s, type: t, tab: t && !avail.includes(t) ? (TABS.find((tb) => TYPES_BY_TAB[tb].includes(t)) ?? s.tab) : s.tab }))}
            className={`fb-opt fb-focus relative flex min-h-12 items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition-all duration-300 ${sel ? "border-champagne bg-champagne/10 text-pearl" : "border-[var(--hairline)] text-pearl/85"} ${dim ? "opacity-55" : ""}`}>
            <Icon className="h-5 w-5 shrink-0 text-champagne" />
            <span className="flex-1">{t ?? "Any"}</span>
            {sel && <ICheck className="h-4 w-4 text-champagne" />}
          </button>
        );
      })}
    </div>
  );
}

function LocPanel({ f, setF }: PP) {
  const [q, setQ] = useState("");
  const ql = q.trim().toLowerCase();
  const areas = AREAS.filter((a) => a.toLowerCase().includes(ql));
  const proj = ql ? projects.filter((p) => !p.sample && p.name.toLowerCase().includes(ql)) : [];
  const toggle = (a: string) => setF((s) => ({ ...s, locs: s.locs.includes(a) ? s.locs.filter((x) => x !== a) : [...s.locs, a] }));
  return (
    <div>
      <label className="flex items-center gap-3 border-b border-[var(--hairline)] pb-3">
        <IconSearch className="h-4 w-4 text-champagne" />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search area or project" aria-label="Search area or project"
          className="w-full bg-transparent text-base text-pearl outline-none placeholder:text-pearl/40" />
      </label>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[0.68rem] font-semibold tracking-[0.24em] text-pearl/60 uppercase">Popular in Pune</span>
        {f.locs.length > 0 && <button type="button" onClick={() => setF((s) => ({ ...s, locs: [] }))} className="fb-focus rounded text-xs text-champagne hover:underline">Clear</button>}
      </div>
      <div role="listbox" aria-multiselectable="true" aria-label="Locations" className="mt-3 flex flex-wrap gap-2">
        {areas.map((a) => {
          const sel = f.locs.includes(a);
          return (
            <button key={a} type="button" role="option" aria-selected={sel} onClick={() => toggle(a)}
              className={`fb-focus min-h-10 rounded-full border px-4 text-sm transition-all duration-300 ${sel ? "border-champagne bg-champagne text-ink" : "fb-opt border-[var(--hairline)] text-pearl/85"}`}>{a}</button>
          );
        })}
        {!areas.length && !proj.length && <p className="text-sm text-pearl/60">No area found. Try another name.</p>}
      </div>
      {proj.length > 0 && (
        <ul className="mt-4 border-t border-[var(--hairline)] pt-3">
          {proj.map((p) => (
            <li key={p.slug}>
              <button type="button" role="option" aria-selected={f.locs.includes(p.location)} onClick={() => !f.locs.includes(p.location) && toggle(p.location)}
                className="fb-opt fb-focus flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-pearl">
                <span>{p.name}</span><span className="text-xs text-pearl/55">{p.location}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function BudgetPanel({ f, setF }: PP) {
  const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;
  const max = Math.max(...HIST);
  return (
    <div>
      <p className="num text-center font-display text-4xl text-pearl" aria-live="polite">{inr(f.lo)} <span className="text-champagne">–</span> {inr(f.hi)}</p>
      <div className="relative mt-6 h-14">
        <div className="absolute inset-x-0 bottom-3 flex h-10 items-end gap-[3px]" aria-hidden>
          {HIST.map((h, i) => {
            const at = MIN + ((i + 0.5) / HIST.length) * (MAX - MIN); const inside = at >= f.lo && at <= f.hi;
            return <span key={i} className={`flex-1 rounded-t-sm transition-colors duration-300 ${inside ? "bg-champagne/30" : "bg-pearl/10"}`} style={{ height: `${(h / max) * 100}%` }} />;
          })}
        </div>
        <div className="absolute inset-x-0 bottom-3 h-px bg-pearl/20" />
        <div className="fb-budget-track absolute bottom-[11px] h-[3px] rounded-full bg-champagne" style={{ left: `${pct(f.lo)}%`, right: `${100 - pct(f.hi)}%` }} />
        <input aria-label="Minimum budget" aria-valuetext={inr(f.lo)} type="range" min={MIN} max={MAX} step={2} value={f.lo}
          onChange={(e) => setF((s) => ({ ...s, lo: Math.min(+e.target.value, s.hi - 20) }))} className="lux-range fb-range absolute inset-x-0 bottom-0 h-6 w-full" />
        <input aria-label="Maximum budget" aria-valuetext={inr(f.hi)} type="range" min={MIN} max={MAX} step={2} value={f.hi}
          onChange={(e) => setF((s) => ({ ...s, hi: Math.max(+e.target.value, s.lo + 20) }))} className="lux-range fb-range absolute inset-x-0 bottom-0 h-6 w-full" />
      </div>
      <div className="mt-1 flex justify-between text-xs text-pearl/50"><span>{inr(MIN)}</span><span>{inr(MAX)}</span></div>
      <div role="listbox" aria-label="Budget presets" className="mt-5 grid grid-cols-2 gap-2">
        {PRESETS[f.tab].map((p) => {
          const sel = f.lo === p.r[0] && f.hi === p.r[1];
          return (
            <button key={p.l} type="button" role="option" aria-selected={sel} onClick={() => setF((s) => ({ ...s, lo: p.r[0], hi: p.r[1] }))}
              className={`fb-opt fb-focus min-h-11 rounded-lg border px-3 text-left text-sm transition-all duration-300 ${sel ? "border-champagne bg-champagne/10 text-pearl" : "border-[var(--hairline)] text-pearl/85"}`}>{p.l}</button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- mobile bottom sheet ---------- */
function Sheet({ f, setF, count, loading, search, onClose }: Shared & { onClose: () => void }) {
  const [dy, setDy] = useState(0);
  const start = useRef<number | null>(null);
  useEffect(() => {
    const k = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k); const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = o; };
  }, [onClose]);
  const Step = ({ n, t, children }: { n: number; t: string; children: ReactNode }) => (
    <section className="border-t border-[var(--hairline)] py-6 first:border-0">
      <p className="mb-4 flex items-baseline gap-3"><span className="num text-sm text-champagne">0{n}</span><span className="text-[0.7rem] font-semibold tracking-[0.24em] text-pearl/80 uppercase">{t}</span></p>
      {children}
    </section>
  );
  return (
    <div className="fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal="true" aria-label="Find your property">
      <div className="fb-fade absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fb-sheet absolute inset-x-0 bottom-0 flex h-[92svh] flex-col rounded-t-[24px]" style={{ transform: `translateY(${dy}px)`, transition: start.current == null ? "transform .35s var(--ease-lux)" : "none" }}>
        <div className="touch-none px-5 pt-3 pb-2"
          onTouchStart={(e) => { start.current = e.touches[0]?.clientY ?? null; }}
          onTouchMove={(e) => { if (start.current != null) setDy(Math.max(0, (e.touches[0]?.clientY ?? start.current) - start.current)); }}
          onTouchEnd={() => { start.current = null; if (dy > 110) onClose(); else setDy(0); }}>
          <span className="mx-auto block h-1 w-10 rounded-full bg-pearl/30" />
          <div className="mt-4 flex items-center justify-between">
            <h2 className="font-display text-3xl text-pearl">Find your <em className="em-gold">property</em></h2>
            <button onClick={onClose} aria-label="Close" className="fb-focus flex h-12 w-12 items-center justify-center rounded-full text-pearl"><IconClose className="h-5 w-5" /></button>
          </div>
          <Tabs tab={f.tab} onTab={(tab) => setF((s) => ({ ...s, tab, type: s.type && TYPES_BY_TAB[tab].includes(s.type) ? s.type : null }))} />
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5">
          <Step n={1} t="Type"><TypePanel f={f} setF={setF} /></Step>
          <Step n={2} t="Location"><LocPanel f={f} setF={setF} /></Step>
          <Step n={3} t="Budget"><BudgetPanel f={f} setF={setF} /></Step>
        </div>
        <div className="border-t border-[var(--hairline)] px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {count === 0 && <p className="mb-3 text-center text-xs text-pearl/70">No exact match. <a href={WHATSAPP} className="inline-flex items-center gap-1 text-champagne"><IconWhatsApp className="h-3.5 w-3.5" />Talk to an advisor</a></p>}
          <button onClick={search} disabled={loading} className="btn-foil fb-focus !h-14 w-full !rounded-full tracking-[0.24em] uppercase">
            {loading ? <span className="fb-spin h-4 w-4 rounded-full border border-ink/30 border-t-ink" /> : <IconSearch className="h-4 w-4" />}
            {loading ? "Searching" : `Search · ${count} ${count === 1 ? "match" : "matches"}`}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- trust row ---------- */
function TrustRow() {
  const items = [
    { I: IShieldCheck, n: "", t: "RERA Registered" },
    { I: IChart, n: "7%", t: "Average ROI*" },
    { I: IGlobe, n: "80%", t: "NRI Clients" },
  ];
  return (
    <ul className="fb-trust mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[0.7rem] leading-none font-semibold tracking-[0.22em] text-pearl/70 uppercase">
      {items.map((x, i) => (
        <li key={x.t} className="flex items-center gap-5">
          {i > 0 && <Dot />}
          <span className="flex items-center gap-2"><x.I className="h-4 w-4 text-champagne" />{x.n && <span className="text-champagne">{x.n}</span>}{x.t}</span>
        </li>
      ))}
      <li className="tracking-[0.12em] normal-case">*Indicative, not guaranteed.</li>
    </ul>
  );
}
