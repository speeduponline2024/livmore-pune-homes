import { z } from "zod";
export const PRIVACY_VERSION = "contact-2026-11-09-v1";
export const CONSENT_VERSION = "measurement-2026-11-09-v1";
export const CONSENT_NOTICE = "Advertising: measure enquiry conversions with Meta (Facebook/Instagram) when connected. Analytics: measure website use with Google Analytics when connected. No names, phone numbers, emails, budgets or requirements are shared for measurement. You may reject or change your choices at any time.";
export const personas = ["Homebuyer", "Investor", "NRI", "Business"] as const;
export const timelines = ["Immediately", "Within 3 months", "3–6 months", "Just exploring"] as const;
export const zones = ["Asia/Kolkata", "America/New_York", "Asia/Dubai", "Europe/London", "Asia/Singapore", "Australia/Sydney"];
const short = z.string().trim().max(150).default("");
export const consentSchema = z.object({ visitorId: z.string().uuid(), advertising: z.boolean(), analytics: z.boolean(), region: z.string().max(10), gpc: z.boolean(), version: z.literal(CONSENT_VERSION) });
export const contactSchema = z.object({
  requestId: z.string().uuid(), firstName: z.string().trim().min(1, "Please enter your first name.").max(60).regex(/^[\p{L}\p{M} .'-]+$/u, "Please enter a valid name."),
  lastName: z.string().trim().min(1, "Please enter your last name.").max(60).regex(/^[\p{L}\p{M} .'-]+$/u, "Please enter a valid name."),
  code: z.string().regex(/^\+\d{1,4}$/), phone: z.string().transform((v) => v.replace(/\s/g, "")).pipe(z.string().regex(/^\d{7,12}$/, "Enter a valid phone number.")),
  email: z.union([z.literal(""), z.string().trim().email("Please check your email address.").max(255)]), persona: z.enum(personas, { message: "Please choose who you are." }),
  timeline: z.enum(timelines, { message: "Choose when you are looking to start." }), requirements: z.string().trim().max(1000),
  consent: z.literal(true, { message: "Please agree to the Privacy Policy." }), project: short, service: short, source: short,
  utm: z.object({ utm_source: short, utm_medium: short, utm_campaign: short, utm_term: short, utm_content: short }),
  timezone: z.string().max(60), website: z.string().max(200), challenge: z.string().max(250), advertisingChoice: consentSchema.nullable(),
});
export type ContactInput = z.input<typeof contactSchema>;
export const countries = [
  { name: "India", iso: "IN", code: "+91" }, { name: "United States", iso: "US", code: "+1" }, { name: "United Arab Emirates", iso: "AE", code: "+971" },
  { name: "United Kingdom", iso: "GB", code: "+44" }, { name: "Singapore", iso: "SG", code: "+65" }, { name: "Australia", iso: "AU", code: "+61" },
  { name: "Canada", iso: "CA", code: "+1" }, { name: "Saudi Arabia", iso: "SA", code: "+966" }, { name: "Qatar", iso: "QA", code: "+974" },
  { name: "Oman", iso: "OM", code: "+968" }, { name: "Kuwait", iso: "KW", code: "+965" }, { name: "Bahrain", iso: "BH", code: "+973" },
  { name: "Germany", iso: "DE", code: "+49" }, { name: "France", iso: "FR", code: "+33" }, { name: "New Zealand", iso: "NZ", code: "+64" },
];
export const offices = [
  { label: "Corporate office", address: "Office No. 1305, Nandan Probiz, Sr. No. 23, Baner-Balewadi Road, Pune 411045", mapQuery: "Nandan Probiz Baner Balewadi Pune" },
  { label: "Registered office", address: "Smile Playgroup, Office No. 205, Survey No. 297, K Square Building, Praveenchandra Keshavlal Shroff Marg, Pan Card Club Road, Baner, Pune 411045", mapQuery: "K Square Building Pan Card Club Road Baner Pune" },
];