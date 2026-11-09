import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IconArrow, IconWhatsApp } from "@/components/lux";
import { budgets, cities, sessionMessage, type InvestorType } from "@/data/investors";
import { WHATSAPP } from "@/data/projects";

function Choice({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return <div><p className="eyebrow mb-3 text-pearl/70">{label}</p><Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label} className="min-h-12 border-champagne/25 text-pearl"><SelectValue placeholder={`Choose ${label.toLowerCase()}`} /></SelectTrigger><SelectContent className="border-champagne/30 bg-ink text-pearl">{options.map((o) => <SelectItem key={o.value} value={o.value} className="min-h-12">{o.label}</SelectItem>)}</SelectContent></Select></div>;
}
export function InvestmentBooking({ investor }: { investor: InvestorType | null }) {
  const [name, setName] = useState(""); const [phone, setPhone] = useState(""); const [code, setCode] = useState("+91");
  const [country, setCountry] = useState(""); const [budget, setBudget] = useState(""); const [time, setTime] = useState(""); const [zone, setZone] = useState("Asia/Kolkata");
  const [touched, setTouched] = useState(false); const [handoff, setHandoff] = useState<string | null>(null);
  const errors = { name: name.trim().length < 2, phone: !/^\d{7,12}$/.test(phone.replace(/\s/g, "")), country: !country.trim(), budget: !budget, time: !time };
  const message = () => sessionMessage({ name, phone, code, country, budget, time, zone, investor: investor ?? "Investor — advice requested" });
  return <div className="glass inv-booking-card">
    <div className="mb-8 border-b border-champagne/20 pb-5"><p className="eyebrow text-champagne">Private investment desk</p><p className="mt-3 text-sm text-pearl/70">{investor ?? "Your personal advisory session"}</p></div>
    <form noValidate onSubmit={(e) => { e.preventDefault(); setTouched(true); setHandoff(null); if (Object.values(errors).some(Boolean)) return; setHandoff(`${WHATSAPP}?text=${encodeURIComponent(message())}`); }} className="space-y-7">
      <input type="hidden" name="investor_type" value={investor ?? ""} />
      <div className="grid gap-7 sm:grid-cols-2">
        <div><label htmlFor="investment-name" className="eyebrow text-pearl/70">Name</label><input id="investment-name" autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setHandoff(null); }} className="field mt-2" placeholder="Your full name" aria-invalid={touched && errors.name} />{touched && errors.name && <p className="inv-error">Please enter your name.</p>}</div>
        <div><label htmlFor="investment-phone" className="eyebrow text-pearl/70">Phone</label><div className="mt-2 flex items-end gap-2"><Select value={code} onValueChange={setCode}><SelectTrigger aria-label="Country code" className="min-h-12 w-24 shrink-0 border-champagne/25"><SelectValue /></SelectTrigger><SelectContent className="border-champagne/30 bg-ink text-pearl">{["+91", "+1", "+971", "+44", "+65", "+61"].map((v) => <SelectItem key={v} value={v} className="min-h-12">{v}</SelectItem>)}</SelectContent></Select><input id="investment-phone" type="tel" autoComplete="tel-national" value={phone} onChange={(e) => { setPhone(e.target.value.replace(/[^\d\s]/g, "")); setHandoff(null); }} className="field min-w-0" placeholder="Mobile number" aria-invalid={touched && errors.phone} /></div>{touched && errors.phone && <p className="inv-error">Enter a valid phone number.</p>}</div>
      </div>
      <div><label htmlFor="investment-country" className="eyebrow text-pearl/70">Country</label><input id="investment-country" autoComplete="country-name" value={country} onChange={(e) => { setCountry(e.target.value); setHandoff(null); }} className="field mt-2" placeholder="Country of residence" aria-invalid={touched && errors.country} />{touched && errors.country && <p className="inv-error">Please share your country.</p>}</div>
      <fieldset><legend className="eyebrow text-pearl/70">Budget range</legend><div className="mt-3 flex flex-wrap gap-2">{budgets.map((v) => <Button key={v} type="button" size="natural" variant="line" aria-pressed={budget === v} className={budget === v ? "border-champagne bg-champagne text-ink" : "text-pearl"} onClick={() => { setBudget(v); setHandoff(null); }}>{v}</Button>)}</div>{touched && errors.budget && <p className="inv-error">Choose your investment budget.</p>}</fieldset>
      <div className="grid gap-7 sm:grid-cols-2"><div><label htmlFor="investment-time" className="eyebrow text-pearl/70">Preferred local time</label><input id="investment-time" type="time" value={time} onChange={(e) => { setTime(e.target.value); setHandoff(null); }} className="field inv-time mt-2" aria-invalid={touched && errors.time} />{touched && errors.time && <p className="inv-error">Choose a preferred time.</p>}</div><Choice label="Time zone" value={zone} onChange={(v) => { setZone(v); setHandoff(null); }} options={[{ value: "Asia/Kolkata", label: "India · Kolkata" }, ...cities.map((c) => ({ value: c.zone, label: c.name }))]} /></div>
      <Button type="submit" variant="foil" size="natural" className="w-full">Start Investing Smarter <IconArrow /></Button>
      {handoff && <div role="status" className="border-t border-champagne/25 pt-5"><p className="text-sm text-pearl/80">Your request is ready. Send it on WhatsApp to ask an advisor to confirm your session.</p><Button asChild variant="line" size="natural" className="mt-4 w-full"><a href={`${WHATSAPP}?text=${encodeURIComponent(message())}`} target="_blank" rel="noreferrer"><IconWhatsApp />Send session request on WhatsApp</a></Button></div>}
      <p className="text-xs leading-relaxed text-pearl/55">Session times are requests, not confirmed bookings. Details are shared only when you send the WhatsApp message.</p>
    </form>
    <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-7 flex items-center justify-center gap-2 text-sm text-champagne"><IconWhatsApp />Prefer WhatsApp? Let's talk.</a>
  </div>;
}