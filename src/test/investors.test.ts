import { describe, expect, it } from "vitest";
import { investmentConfig, illustrateValue, localClock, priorities, sessionMessage } from "@/data/investors";

describe("Investor advisory rules", () => {
  it("limits investment inputs to ₹78 lakh–₹5 crore", () => {
    expect(investmentConfig.amount.min).toBe(7800000);
    expect(investmentConfig.amount.max).toBe(50000000);
    expect(illustrateValue(0, 3, "Residential")).toEqual(illustrateValue(7800000, 3, "Residential"));
  });
  it("limits the holding period to 3–10 years", () => {
    expect(investmentConfig.years).toEqual({ min: 3, max: 10 });
    expect(illustrateValue(7800000, 12, "Land")).toEqual(illustrateValue(7800000, 10, "Land"));
  });
  it("calculates a range using the explicitly placeholder assumptions", () => {
    const result = illustrateValue(10000000, 3, "Residential");
    expect(result.low).toBeCloseTo(10000000 * 1.03 ** 3);
    expect(result.high).toBeCloseTo(10000000 * 1.05 ** 3);
  });
  it("preserves investor choice and local time in the request", () => {
    const text = sessionMessage({ name: "Test", code: "+971", phone: "501234567", country: "UAE", budget: "₹1.5–3Cr", time: "18:30", zone: "Asia/Dubai", investor: "NRI investor" });
    expect(text).toContain("Investor: NRI investor");
    expect(text).toContain("18:30 (Asia/Dubai)");
    expect(text).toContain("Phone: +971501234567");
  });
  it("prioritises different opportunities for each investor type", () => {
    expect(priorities["NRI investor"][0]).toBe("commercial");
    expect(priorities["HNI diversifying a portfolio"][0]).toBe("land");
    expect(priorities["First-time investor"][0]).toBe("residential");
  });
  it("shows local clock times rather than browser-local times", () => {
    const now = new Date("2026-11-09T12:00:00Z");
    expect(localClock(now, "Asia/Dubai")).toBe("16:00");
    expect(localClock(now, "Asia/Singapore")).toBe("20:00");
  });
});