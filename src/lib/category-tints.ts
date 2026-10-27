/** Tinted art-panel backgrounds for each pantry shelf, keyed by category slug. */
const tints: Record<string, string> = {
  "dals-pulses": "bg-ivory-300/60",
  "millets-grains": "bg-saffron-200/45",
  "ghee-dairy": "bg-saffron-300/40",
  "pickles-preserves": "bg-terracotta-300/50",
  "chutneys-condiments": "bg-forest-100",
  "hill-honey": "bg-saffron-200/70",
  "spices-masalas": "bg-terracotta-300/30",
  "teas-beverages": "bg-ivory-200",
};

export function categoryTint(slug: string): string {
  return tints[slug] ?? "bg-ivory-200";
}
