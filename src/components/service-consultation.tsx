import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { IconArrow, IconWhatsApp } from "@/components/lux";
import { consultationMessage } from "@/data/services";
import { WHATSAPP } from "@/data/projects";

export function ServiceConsultation({ service, onClose }: { service: string | null; onClose: () => void }) {
  return <Dialog open={service !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
    <DialogContent className="service-dialog max-h-[90svh] w-[calc(100%-2rem)] overflow-y-auto border-champagne/30 bg-ink p-6 text-pearl shadow-none sm:p-9" data-lenis-prevent>
      <DialogHeader><p className="eyebrow mb-3 text-champagne">A personal consultation</p><DialogTitle className="font-display text-4xl font-normal">Let's make your next move.</DialogTitle><DialogDescription className="pt-3 text-sm text-pearl/65">Share your details, then send your request to an advisor on WhatsApp.</DialogDescription></DialogHeader>
      {service && <ConsultationForm key={service} service={service} />}
    </DialogContent>
  </Dialog>;
}

function ConsultationForm({ service }: { service: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("+91");
  const [persona, setPersona] = useState("");
  const [touched, setTouched] = useState(false);
  const [ready, setReady] = useState(false);
  const validName = name.trim().length >= 2;
  const validPhone = /^\d{7,12}$/.test(phone.replace(/\s/g, ""));
  const url = `${WHATSAPP}?text=${encodeURIComponent(consultationMessage(name, `${code}${phone.replace(/\s/g, "")}`, persona, service))}`;
  return <>
    <div className="mt-2 border-y border-champagne/20 py-4"><p className="eyebrow text-pearl/50">Selected service</p><p className="mt-2 text-sm leading-relaxed text-champagne">{service}</p></div>
    {ready ? <div role="status" className="py-4"><h3 className="text-3xl">Your request is ready, {name.trim().split(" ")[0]}.</h3><p className="mt-3 text-sm leading-relaxed text-pearl/70">Send it on WhatsApp to start your conversation with Livmore.</p><Button asChild variant="foil" size="natural" className="mt-6 w-full"><a href={url} target="_blank" rel="noreferrer"><IconWhatsApp />Send on WhatsApp</a></Button></div> : <form noValidate onSubmit={(e) => { e.preventDefault(); setTouched(true); if (validName && validPhone && persona) setReady(true); }} className="mt-2 space-y-5">
      <input type="hidden" name="service" value={service} />
      <div><label htmlFor="service-name" className="eyebrow text-pearl/70">Name</label><input id="service-name" autoComplete="name" className="field" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={touched && !validName} aria-describedby={touched && !validName ? "service-name-error" : undefined} />{touched && !validName && <p id="service-name-error" className="mt-2 text-xs text-champagne-light">Please share your name.</p>}</div>
      <div><label htmlFor="service-phone" className="eyebrow text-pearl/70">Phone</label><div className="mt-2 flex items-center gap-3"><Select value={code} onValueChange={setCode}><SelectTrigger aria-label="Country code" className="h-12 w-28 shrink-0 border-champagne/25"><SelectValue /></SelectTrigger><SelectContent className="z-[70] border-champagne/30 bg-ink text-pearl">{["+91", "+1", "+971", "+65", "+44"].map((c) => <SelectItem key={c} value={c} className="min-h-12">{c}</SelectItem>)}</SelectContent></Select><input id="service-phone" type="tel" autoComplete="tel-national" className="field min-w-0" placeholder="Mobile number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d\s]/g, ""))} aria-invalid={touched && !validPhone} aria-describedby={touched && !validPhone ? "service-phone-error" : undefined} /></div>{touched && !validPhone && <p id="service-phone-error" className="mt-2 text-xs text-champagne-light">Enter a valid phone number.</p>}</div>
      <fieldset><legend className="eyebrow text-pearl/70">I am a…</legend><div className="mt-3 flex flex-wrap gap-2">{["Homebuyer", "Investor", "NRI"].map((p) => <Button key={p} type="button" variant="line" size="natural" aria-pressed={persona === p} onClick={() => setPersona(p)} className={`px-4 text-xs ${persona === p ? "border-champagne bg-champagne text-ink" : "border-champagne/25 text-pearl"}`}>{p}</Button>)}</div>{touched && !persona && <p className="mt-2 text-xs text-champagne-light">Choose who you are.</p>}</fieldset>
      <Button type="submit" variant="foil" size="natural" className="w-full">Prepare consultation request <IconArrow /></Button>
      <p className="text-xs leading-relaxed text-pearl/55">Your details are sent only when you send the WhatsApp message.</p>
    </form>}
  </>;
}