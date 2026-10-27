import { z } from "zod";

export type ContactNoteField = "name" | "phone" | "message";

export type ContactNoteState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactNoteField, string>>;
};

export function normalizeIndianMobile(value: string): string {
  let digits = value.replace(/\D/g, "");

  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  }

  if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  return digits;
}

/**
 * Matches the constraints on public.messages so a valid form never bounces
 * off a database check.
 */
export const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell us your name.")
    .max(120, "Please keep the name under 120 characters."),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianMobile)
    .refine((value) => /^[6-9][0-9]{9}$/.test(value), {
      message: "Enter a 10-digit Indian mobile number.",
    }),
  message: z
    .string()
    .trim()
    .min(1, "Please write a short note.")
    .max(2000, "Please keep the note under 2,000 characters."),
});
