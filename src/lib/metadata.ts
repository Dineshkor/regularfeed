import type { Metadata } from "next";

/**
 * Temporary route shells must never be indexed while their real content is
 * still being built.
 */
export function noIndexMetadata(title: string): Metadata {
  return {
    title,
    robots: {
      index: false,
      follow: false,
    },
  };
}
