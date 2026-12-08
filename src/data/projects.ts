import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import tower from "@/assets/hero-tower.jpg";
import interior from "@/assets/interior-living.jpg";

export type Status = "Open for Booking" | "Under Construction" | "Sold Out";
export type Category = "Residential" | "Commercial" | "Land & Industrial" | "Pre-leased";

export interface Project {
  slug: string;
  name: string;
  location: string;
  category: Category;
  config: string[];
  configLabel: string;
  status: Status;
  /** Starting price in lakh; null when not yet published */
  priceFromLakh: number | null;
  possession: string;
  image: string;
  sample?: boolean;
}

export const RERA = "A52100030442";
export const PHONE = "+91-909 100 29 29";
export const PHONE_TEL = "+919091002929";
export const WHATSAPP = "https://wa.me/919091002929";
export const EMAIL = "contact@livmore.co.in";

export const projects: Project[] = [
  { slug: "riddhi-siddhi-imperia", name: "Riddhi Siddhi Imperia", location: "Narhe", category: "Residential", config: ["2 BHK"], configLabel: "Premium 2 BHK", status: "Open for Booking", priceFromLakh: null, possession: "Dec 2027", image: residential },
  { slug: "pancard-business-hub", name: "Pancard Business Hub", location: "Baner", category: "Commercial", config: ["Office", "Showroom"], configLabel: "Offices & showrooms", status: "Sold Out", priceFromLakh: null, possession: "Dec 2027", image: commercial },
  { slug: "avenue-promenade", name: "Avenue Promenade", location: "Baner", category: "Commercial", config: ["Office", "Showroom"], configLabel: "G+15 offices & showrooms", status: "Open for Booking", priceFromLakh: null, possession: "Under construction", image: tower },
  { slug: "sample-balewadi-residences", name: "Sample — Balewadi Residences", location: "Balewadi", category: "Residential", config: ["3 BHK", "4 BHK"], configLabel: "3 & 4 BHK", status: "Under Construction", priceFromLakh: 180, possession: "Sample date", image: interior, sample: true },
  { slug: "sample-hinjewadi-heights", name: "Sample — Hinjewadi Heights", location: "Hinjewadi", category: "Residential", config: ["1 BHK", "2 BHK"], configLabel: "1 & 2 BHK", status: "Open for Booking", priceFromLakh: 78, possession: "Sample date", image: residential, sample: true },
  { slug: "sample-chakan-logistics-park", name: "Sample — Chakan Logistics Park", location: "Chakan", category: "Land & Industrial", config: [], configLabel: "Industrial land", status: "Open for Booking", priceFromLakh: 320, possession: "Ready", image: commercial, sample: true },
  { slug: "sample-talegaon-pre-leased", name: "Sample — Talegaon Pre-leased", location: "Talegaon", category: "Pre-leased", config: ["Showroom"], configLabel: "Leased showroom", status: "Under Construction", priceFromLakh: 450, possession: "Sample date", image: tower, sample: true },
];

export const formatPrice = (p: Project) =>
  p.priceFromLakh == null ? "₹__ onwards" : p.priceFromLakh >= 100 ? `₹${(p.priceFromLakh / 100).toFixed(2)} Cr` : `₹${p.priceFromLakh} L`;
