import { describe, expect, it } from "vitest";
import { contactSchema, offices, timelines } from "@/data/contact";
const valid = { requestId: "00000000-0000-4000-8000-000000000001", firstName: "Test", lastName: "Enquiry", code: "+91", phone: "9876543210", email: "", persona: "Homebuyer", timeline: "Immediately", requirements: "2 BHK in Narhe", consent: true, project: "Imperia", service: "", source: "contact", utm: { utm_source: "test", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "" }, timezone: "Asia/Kolkata", website: "", challenge: "test", advertisingChoice: null };
describe("Contact enquiry validation", () => {
  it("requires first name", () => expect(contactSchema.safeParse({ ...valid, firstName: "" }).success).toBe(false));
  it("requires last name", () => expect(contactSchema.safeParse({ ...valid, lastName: "" }).success).toBe(false));
  it("requires a valid phone", () => expect(contactSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false));
  it("allows omitted optional email", () => expect(contactSchema.safeParse(valid).success).toBe(true));
  it("rejects invalid optional email", () => expect(contactSchema.safeParse({ ...valid, email: "bad" }).success).toBe(false));
  it("requires contact privacy agreement", () => expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it("allows all four supplied visitor types", () => { for (const persona of ["Homebuyer", "Investor", "NRI", "Business"]) expect(contactSchema.safeParse({ ...valid, persona }).success).toBe(true); });
  it("preserves project and campaign context", () => { const data = contactSchema.parse(valid); expect(data.project).toBe("Imperia"); expect(data.utm.utm_source).toBe("test"); });
  it("caps free text before storage", () => expect(contactSchema.safeParse({ ...valid, requirements: "x".repeat(1001) }).success).toBe(false));
  it("uses the supplied timing choices", () => expect(timelines).toEqual(["Immediately", "Within 3 months", "3–6 months", "Just exploring"]));
  it("preserves the corporate address", () => expect(offices[0]?.address).toBe("Office No. 1305, Nandan Probiz, Sr. No. 23, Baner-Balewadi Road, Pune 411045"));
  it("preserves the registered address", () => expect(offices[1]?.address).toBe("Smile Playgroup, Office No. 205, Survey No. 297, K Square Building, Praveenchandra Keshavlal Shroff Marg, Pan Card Club Road, Baner, Pune 411045"));
});