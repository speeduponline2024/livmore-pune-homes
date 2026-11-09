import { createServerFn } from "@tanstack/react-start";
import { contactSchema, consentSchema, PRIVACY_VERSION } from "@/data/contact";
import { z } from "zod";

export const getContactChallenge = createServerFn({ method: "POST" }).handler(async () => {
  const secret = process.env['SUPABASE_SERVICE_ROLE_KEY'];
  if (!secret) throw new Error("Enquiry service is unavailable.");
  const stamp = `${Date.now()}.${crypto.randomUUID()}`;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signed = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(stamp));
  return `${stamp}.${Array.from(new Uint8Array(signed), (v) => v.toString(16).padStart(2, "0")).join("")}`;
});
export const saveVisitorConsent = createServerFn({ method: "POST" }).inputValidator((v) => consentSchema.parse(v)).handler(async ({ data }) => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("visitor_consents").insert({ visitor_id: data.visitorId, version: data.version, advertising: data.advertising && !data.gpc, analytics: data.analytics, region: data.region, gpc: data.gpc });
  if (error) throw new Error("Your choices could not be saved. Please try again.");
  return { saved: true };
});
export const submitContact = createServerFn({ method: "POST" }).inputValidator((v) => contactSchema.parse(v)).handler(async ({ data }) => {
  const secret = process.env['SUPABASE_SERVICE_ROLE_KEY'];
  const [stamp, nonce, signature] = data.challenge.split(".");
  const age = Date.now() - Number(stamp);
  if (!secret || data.website || !stamp || !nonce || !signature || age < 1500 || age > 7200000) throw new Error("Please refresh the form and try again.");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  if (!/^[0-9a-f]{64}$/.test(signature)) throw new Error("Please refresh the form and try again.");
  const bytes = new Uint8Array(signature.match(/../g)?.map((v) => parseInt(v, 16)) ?? []);
  if (!await crypto.subtle.verify("HMAC", key, bytes, new TextEncoder().encode(`${stamp}.${nonce}`))) throw new Error("Please refresh the form and try again.");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${secret}:${data.code}${data.phone}`));
  const rateKey = Array.from(new Uint8Array(digest), (v) => v.toString(16).padStart(2, "0")).join("");
  const { data: allowed, error: rateError } = await supabaseAdmin.rpc("contact_allow_request", { p_key: rateKey });
  if (rateError || !allowed) throw new Error("Please try again later, or call or WhatsApp us directly.");
  const { data: row, error } = await supabaseAdmin.from("contact_submissions").upsert({ request_id: data.requestId, first_name: data.firstName, last_name: data.lastName, phone: `${data.code}${data.phone}`, email: data.email || null, persona: data.persona, timeline: data.timeline, requirements: data.requirements, project: data.project, service: data.service, source: data.source, utm: data.utm, timezone: data.timezone, privacy_version: PRIVACY_VERSION, advertising_choice: data.advertisingChoice ?? {} }, { onConflict: "request_id", ignoreDuplicates: true }).select("id").maybeSingle();
  if (error) throw new Error("We couldn't save your enquiry. Please try again or WhatsApp us.");
  return { saved: true, receipt: row?.id ?? data.requestId };
});