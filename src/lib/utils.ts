import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names while letting later Tailwind utilities win.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Prices are stored as whole rupees in Postgres, so display them that way too.
 */
export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

/**
 * Google Maps search fallback for places without a configured map link.
 */
export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Build a wa.me link from an Indian mobile number.
 *
 * Accepts "+91 98765 43210", "9876543210", or "09876543210". Returns null when
 * there is no usable number so callers can hide the WhatsApp action entirely.
 */
export function buildWhatsAppUrl(
  phone: string | null | undefined,
  message: string,
): string | null {
  const digits = (phone ?? "").replace(/\D/g, "");

  if (!digits) {
    return null;
  }

  let normalized = digits;

  if (normalized.length === 10 && /^[6-9]/.test(normalized)) {
    normalized = `91${normalized}`;
  } else if (normalized.length === 11 && normalized.startsWith("0")) {
    normalized = `91${normalized.slice(1)}`;
  }

  if (normalized.length < 11) {
    return null;
  }

  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
