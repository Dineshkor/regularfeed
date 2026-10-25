import { describe, expect, it } from "vitest";

import { buildWhatsAppUrl, cn, formatINR } from "@/lib/utils";

describe("formatINR", () => {
  it("formats whole rupees with Indian digit grouping", () => {
    expect(formatINR(1600)).toContain("₹");
    expect(formatINR(1600)).toContain("1,600");
  });

  it("formats zero", () => {
    expect(formatINR(0)).toContain("₹0");
  });
});

describe("buildWhatsAppUrl", () => {
  it("normalises an Indian mobile number with a country code", () => {
    expect(buildWhatsAppUrl("+91 98765 43210", "Order HP-123")).toBe(
      "https://wa.me/919876543210?text=Order%20HP-123",
    );
  });

  it("adds 91 to a plain 10 digit Indian mobile number", () => {
    expect(buildWhatsAppUrl("9876543210", "Hello")).toBe(
      "https://wa.me/919876543210?text=Hello",
    );
  });

  it("drops a leading zero before adding the country code", () => {
    expect(buildWhatsAppUrl("09876543210", "Hello")).toBe(
      "https://wa.me/919876543210?text=Hello",
    );
  });

  it("returns null when no usable number is configured", () => {
    expect(buildWhatsAppUrl("", "Hello")).toBeNull();
    expect(buildWhatsAppUrl(undefined, "Hello")).toBeNull();
    expect(buildWhatsAppUrl("12345", "Hello")).toBeNull();
  });
});

describe("cn", () => {
  it("merges conflicting Tailwind classes with the last one winning", () => {
    expect(cn("px-2 text-sm", false && "hidden", "px-4")).toBe("text-sm px-4");
  });
});
