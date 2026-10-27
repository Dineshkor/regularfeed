import { describe, expect, it } from "vitest";

import {
  contactMessageSchema,
  normalizeIndianMobile,
} from "@/lib/contact-message";

describe("normalizeIndianMobile", () => {
  it.each([
    ["9876543210", "9876543210"],
    ["98765 43210", "9876543210"],
    ["+91 98765 43210", "9876543210"],
    ["91 98765 43210", "9876543210"],
    ["09876543210", "9876543210"],
  ])("normalizes %s", (input, expected) => {
    expect(normalizeIndianMobile(input)).toBe(expected);
  });
});

describe("contactMessageSchema", () => {
  it("trims a complete note and normalizes the phone", () => {
    const parsed = contactMessageSchema.parse({
      name: "  Asha Rawat ",
      phone: "+91 98765 43210",
      message: "  Is the wild honey back in stock? ",
    });

    expect(parsed).toEqual({
      name: "Asha Rawat",
      phone: "9876543210",
      message: "Is the wild honey back in stock?",
    });
  });

  it.each(["12345", "5876543210", "98765432101"])(
    "rejects the unusable number %s",
    (phone) => {
      const result = contactMessageSchema.safeParse({
        name: "Asha Rawat",
        phone,
        message: "A note.",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.phone?.[0]).toMatch(
          /10-digit Indian mobile/,
        );
      }
    },
  );

  it("requires a real name and a note", () => {
    const result = contactMessageSchema.safeParse({
      name: "A",
      phone: "9876543210",
      message: "   ",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.name?.[0]).toBeTruthy();
      expect(errors.message?.[0]).toBeTruthy();
    }
  });

  it("caps the note at the database limit", () => {
    const result = contactMessageSchema.safeParse({
      name: "Asha Rawat",
      phone: "9876543210",
      message: "a".repeat(2001),
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.message?.[0]).toMatch(
        /2,000/,
      );
    }
  });
});
