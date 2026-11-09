import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CONSENT_NOTICE, CONSENT_VERSION, consentSchema } from "@/data/contact";
import { saveVisitorConsent } from "@/lib/contact.functions";

const KEY = "livmore-measurement-choice";
export function readMeasurementChoice() {
  try { return consentSchema.parse(JSON.parse(localStorage.getItem(KEY) ?? "null")); } catch { return null; }
}
export function ContactConsent() {
  const save = useServerFn(saveVisitorConsent);
  const [open, setOpen] = useState(false); const [region, setRegion] = useState("XX"); const [advertising, setAdvertising] = useState(false); const [analytics, setAnalytics] = useState(false); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => {
    const settings = () => { const v = readMeasurementChoice(); setAdvertising(v?.advertising ?? false); setAnalytics(v?.analytics ?? false); setOpen(true); };
    window.addEventListener("livmore-cookie-settings", settings);
    const controller = new AbortController(); const timer = window.setTimeout(() => controller.abort(), 2000);
    fetch("/cdn-cgi/trace", { signal: controller.signal }).then(async (r) => {
      if (!r.ok) throw new Error();
      const fields = Object.fromEntries((await r.text()).trim().split("\n").map((line) => line.split("=")));
      const loc = fields['loc'] ?? "XX";
      if (fields['h'] !== window.location.host || !/^[A-Z]{2}$/.test(loc) || loc === "T1") throw new Error();
      setRegion(loc);
      const consentRegions = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH".split(" ");
      if (!readMeasurementChoice() && (loc === "XX" || consentRegions.includes(loc))) setOpen(true);
    }).catch(() => { if (!readMeasurementChoice()) setOpen(true); }).finally(() => clearTimeout(timer));
    return () => { controller.abort(); clearTimeout(timer); window.removeEventListener("livmore-cookie-settings", settings); };
  }, []);
  async function choose(ad: boolean, an: boolean) {
    setBusy(true); setError("");
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    const previous = readMeasurementChoice();
    const value = { visitorId: previous?.visitorId ?? crypto.randomUUID(), advertising: ad && !gpc, analytics: an, gpc, region, version: CONSENT_VERSION };
    // Refusal takes effect immediately even if evidence storage is temporarily unavailable.
    if (!ad) { localStorage.setItem(KEY, JSON.stringify(value)); window.fbq?.("consent", "revoke"); }
    try { await save({ data: value }); localStorage.setItem(KEY, JSON.stringify(value)); window.dispatchEvent(new Event("livmore-consent-change")); setOpen(false); }
    catch { setError("Your choices could not be saved. Please try again."); } finally { setBusy(false); }
  }
  useEffect(() => { const changed = () => { const v = readMeasurementChoice(); if (!v?.advertising) window.fbq?.("consent", "revoke"); }; window.addEventListener("storage", changed); return () => window.removeEventListener("storage", changed); }, []);
  return <>{open && <aside aria-label="Privacy choices" className="contact-consent" role="region"><p className="font-display text-2xl text-pearl">Your privacy, your choice.</p><p className="mt-3 text-xs leading-relaxed text-pearl/75">{CONSENT_NOTICE}</p><div className="mt-4 flex gap-6 text-sm text-pearl"><label className="flex items-center gap-2"><Checkbox checked={advertising} onCheckedChange={(v) => setAdvertising(v === true)} />Advertising</label><label className="flex items-center gap-2"><Checkbox checked={analytics} onCheckedChange={(v) => setAnalytics(v === true)} />Analytics</label></div>{error && <p role="alert" className="mt-3 text-xs text-champagne">{error}</p>}<div className="mt-5 flex flex-wrap gap-2"><Button variant="line" size="natural" disabled={busy} onClick={() => choose(false, false)}>Reject optional</Button><Button variant="line" size="natural" disabled={busy} onClick={() => choose(advertising, analytics)}>Save choices</Button><Button variant="line" size="natural" disabled={busy} onClick={() => choose(true, true)}>Accept optional</Button></div><Link to="/privacy" className="mt-3 inline-block text-xs text-champagne underline">Privacy Policy</Link></aside>}</>;
}