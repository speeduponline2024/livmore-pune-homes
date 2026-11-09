import { describe, expect, it } from "vitest";
import { aboutMetrics } from "@/data/about";

describe("About figures supplied by Livmore", () => {
  it("uses 7% average ROI", () => {
    expect(aboutMetrics.find((m) => m.label === "Average ROI")).toMatchObject({ value: 7, suffix: "%" });
  });
  it("uses 20+ industrial leases closed", () => {
    expect(aboutMetrics.find((m) => m.label === "Industrial leases closed")).toMatchObject({ value: 20, suffix: "+" });
  });
  it("uses 80% NRI clients", () => {
    expect(aboutMetrics.find((m) => m.label === "NRI clients")).toMatchObject({ value: 80, suffix: "%" });
  });
});