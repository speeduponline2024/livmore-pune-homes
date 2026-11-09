export type AssetClass = "Residential" | "Commercial" | "Land";
export type InvestorType = "NRI investor" | "HNI diversifying a portfolio" | "First-time investor";
export type OfferId = "residential" | "commercial" | "land" | "industrial";

// Placeholder modelling inputs, not Livmore forecasts. Replace only with reviewed assumptions.
export const investmentConfig = {
  amount: { min: 7800000, max: 50000000, step: 100000 },
  years: { min: 3, max: 10 },
  assumptions: {
    Residential: { low: 0.03, high: 0.05 },
    Commercial: { low: 0.04, high: 0.06 },
    Land: { low: 0.02, high: 0.07 },
  },
};
export function illustrateValue(amount: number, years: number, asset: AssetClass) {
  const principal = Math.min(investmentConfig.amount.max, Math.max(investmentConfig.amount.min, amount));
  const period = Math.min(10, Math.max(3, years));
  const rate = investmentConfig.assumptions[asset];
  return { low: principal * (1 + rate.low) ** period, high: principal * (1 + rate.high) ** period };
}
export function money(value: number) {
  return value >= 10000000 ? `₹${(value / 10000000).toFixed(2).replace(/0$/, "")}Cr` : `₹${(value / 100000).toFixed(0)}L`;
}
export const investorTypes: InvestorType[] = ["NRI investor", "HNI diversifying a portfolio", "First-time investor"];
export const priorities: Record<InvestorType, OfferId[]> = {
  "NRI investor": ["commercial", "residential", "industrial", "land"],
  "HNI diversifying a portfolio": ["land", "industrial", "commercial", "residential"],
  "First-time investor": ["residential", "commercial", "land", "industrial"],
};
export const offers: { id: OfferId; label: string; title: string; bullets: string[] }[] = [
  { id: "residential", label: "Residential", title: "A home in your portfolio.", bullets: ["Pre-launch bookings with pricing reviewed for value", "Rental-yield opportunities, subject to tenancy and market conditions", "Gated communities with resale visibility"] },
  { id: "commercial", label: "Commercial", title: "Space that works for capital.", bullets: ["Showrooms and offices with long-term rental demand", "Pre-leased units with contractual annual rent; payment and vacancy risks apply", "Co-branded leasing opportunities for ongoing cashflow"] },
  { id: "land", label: "Land & Plotting", title: "Positioned for the long view.", bullets: ["Strategic land banking in growing corridors", "Redevelopment and joint venture support", "Clear-title plots in West Pune, East Pune and MIDC zones"] },
  { id: "industrial", label: "BTS & Industrial", title: "Infrastructure. With intent.", bullets: ["Lease tie-ups with corporates and manufacturers", "BTS warehouse investments with long-term tenancy models"] },
];
export const cities = [
  { name: "New York", zone: "America/New_York" }, { name: "Dubai", zone: "Asia/Dubai" },
  { name: "London", zone: "Europe/London" }, { name: "Singapore", zone: "Asia/Singapore" }, { name: "Sydney", zone: "Australia/Sydney" },
];
export function localClock(date: Date, zone: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
}
export const budgets = ["₹78L–1.5Cr", "₹1.5–3Cr", "₹3–5Cr"];
export type SessionRequest = { name: string; code: string; phone: string; country: string; budget: string; time: string; zone: string; investor: string };
export function sessionMessage(v: SessionRequest) {
  return `Hello Livmore, I'd like a 1-on-1 Investment Session.\nName: ${v.name.trim()}\nPhone: ${v.code}${v.phone.replace(/\s/g, "")}\nInvestor: ${v.investor}\nCountry: ${v.country}\nBudget: ${v.budget}\nPreferred time: ${v.time} (${v.zone})\nPlease confirm availability. I understand returns are indicative, not guaranteed.`;
}