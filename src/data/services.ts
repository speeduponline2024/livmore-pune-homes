export const services = [
  { id: "commercial", number: "01", title: "Commercial", short: "Commercial", tagline: "Where your business finds its space.", offers: ["Office floors in prime IT/business zones", "Showrooms on high-street frontage", "Investment-grade commercial units", "Long-term leasing support", "Brand customisation and interior planning"], projects: ["pancard-business-hub", "avenue-promenade"] },
  { id: "residential", number: "02", title: "Residential", short: "Residential", tagline: "Premium homes, personalised guidance.", note: "For families, professionals and NRIs.", offers: ["Vastu-optimised floor plan selection", "RERA and legal due diligence", "Site visits and virtual tours", "Festive booking offers and pre-launch access"], projects: ["riddhi-siddhi-imperia"] },
  { id: "investment", number: "03", title: "Investment Consulting & ROI Mapping", short: "Investment & ROI", tagline: "Real estate with financial foresight.", offers: ["High-ROI land and pre-leased asset options", "Area appreciation reports", "NRI property advisory and documentation", "Tax and legal consultation support", "Portfolio planning for real estate allocation"], projects: [] },
  { id: "bts", number: "04", title: "Built-to-Suit (BTS) Industrial Leasing", short: "BTS Industrial Leasing", tagline: "Precision-leased infrastructure.", offers: ["Site identification based on logistics and zoning", "End-to-end BTS negotiation and deal closure", "Compliance and licensing assistance", "Industrial corridor expertise: Chakan, Ranjangaon, Talegaon"], projects: [] },
  { id: "land", number: "05", title: "Land Transactions & Acquisition Support", short: "Land & Acquisition", tagline: "Strategic land banking for builders and investors.", offers: ["Off-market land opportunities", "Title clearance and due diligence", "Joint venture structuring", "FSI and sanction evaluation", "Government liaisoning"], projects: [] },
  { id: "licensing", number: "06", title: "Government Licensing & Corporate Contracting", short: "Licensing & Contracting", tagline: "Navigate complex approvals with confidence.", offers: ["NA, NOC and environmental clearances", "RERA registration assistance", "Development agreement structuring", "Corporate infrastructure contracting"], projects: [] },
] as const;
export type ServiceId = typeof services[number]["id"];
export const audiences = [
  { label: "Homes", target: "residential", matches: ["residential"] },
  { label: "Business", target: "commercial", matches: ["commercial", "licensing"] },
  { label: "Investors", target: "investment", matches: ["investment", "land", "commercial"] },
  { label: "Land & Industrial", target: "bts", matches: ["bts", "land", "licensing"] },
] as const satisfies readonly { label: string; target: ServiceId; matches: readonly ServiceId[] }[];

export function consultationMessage(name: string, phone: string, persona: string, service: string) {
  return `Hello Livmore, I'd like to schedule a consultation.\nService: ${service}\nName: ${name.trim()}\nPhone: ${phone.trim()}\nI am a: ${persona}`;
}