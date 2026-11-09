import { describe, expect, it } from "vitest";
import { audiences, consultationMessage, services } from "@/data/services";

describe("Services consultation context", () => {
  it("preserves the chosen service in the advisor request", () => {
    const message = consultationMessage("Ananya", "+919876543210", "Investor", "Investment Consulting & ROI Mapping");
    expect(message).toContain("Service: Investment Consulting & ROI Mapping");
    expect(message).toContain("Phone: +919876543210");
  });
  it("matches Homes to residential guidance", () => {
    expect(audiences.find((a) => a.label === "Homes")?.target).toBe("residential");
  });
  it("matches Business to commercial guidance", () => {
    expect(audiences.find((a) => a.label === "Business")?.target).toBe("commercial");
  });
  it("matches Investors to investment guidance", () => {
    expect(audiences.find((a) => a.label === "Investors")?.target).toBe("investment");
  });
  it("matches Land & Industrial to BTS leasing", () => {
    expect(audiences.find((a) => a.label === "Land & Industrial")?.target).toBe("bts");
  });
  it("links commercial services to both supplied projects", () => {
    expect(services.find((s) => s.id === "commercial")?.projects).toEqual(["pancard-business-hub", "avenue-promenade"]);
  });
  it("links residential services to Riddhi Siddhi Imperia", () => {
    expect(services.find((s) => s.id === "residential")?.projects).toEqual(["riddhi-siddhi-imperia"]);
  });
});