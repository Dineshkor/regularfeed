"use client";

import {
  ArrowRight,
  CloudRain,
  Snowflake,
  Sprout,
  Sun,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type Season = {
  id: string;
  label: string;
  months: string;
  icon: LucideIcon;
  title: string;
  note: string;
  shelf: { name: string; hi: string }[];
  kitchen: string;
};

const seasons: Season[] = [
  {
    id: "spring",
    label: "Spring",
    months: "Mar — Apr",
    icon: Sprout,
    title: "Buransh on the ridges.",
    note: "The rhododendron trees above the village come into flower, and the kitchen puts up buransh squash in small lots while it lasts. Mornings are still cool; the deck is best after lunch.",
    shelf: [
      { name: "Buransh squash", hi: "बुरांश शरबत" },
      { name: "Hill honey", hi: "पहाड़ी शहद" },
      { name: "Mountain tea", hi: "हर्बल पहाड़ी चाय" },
    ],
    kitchen: "First lunches outside, and chai that lasts an hour.",
  },
  {
    id: "summer",
    label: "Summer",
    months: "May — Jun",
    icon: Sun,
    title: "Honey harvest mornings.",
    note: "Forest honey is collected from the ridges around Shama and bottled without blending. Packing starts early, before the heat settles into the valley.",
    shelf: [
      { name: "Wild forest honey", hi: "जंगली पहाड़ी शहद" },
      { name: "Millet mix", hi: "हिमालयी मिलेट मिक्स" },
      { name: "Mandua flour", hi: "मंडुआ आटा" },
    ],
    kitchen: "Cold drinks, momos, and the long view at noon.",
  },
  {
    id: "monsoon",
    label: "Monsoon",
    months: "Jul — Sep",
    icon: CloudRain,
    title: "Mist, mandua, slow days.",
    note: "Rain settles over the valley and the hills go quiet. Field greens come in, the chakki grinds mandua, and the kitchen steams momos while the windows fog over.",
    shelf: [
      { name: "Mandua flour", hi: "मंडुआ आटा" },
      { name: "Millet mix", hi: "हिमालयी मिलेट मिक्स" },
      { name: "Timur pepper", hi: "तिमूर" },
    ],
    kitchen: "Steamed momos and ginger chai, all afternoon.",
  },
  {
    id: "winter",
    label: "Winter",
    months: "Oct — Feb",
    icon: Snowflake,
    title: "Clear views, slow food.",
    note: "After the monsoon the air clears and the long ridge returns. Rajma and timur are dried and stored, the honey is in the jar, and the dining hall stays warm.",
    shelf: [
      { name: "Pahadi rajma", hi: "पहाड़ी राजमा" },
      { name: "Timur pepper", hi: "तिमूर" },
      { name: "Wild forest honey", hi: "जंगली पहाड़ी शहद" },
    ],
    kitchen: "Rajma thali, tandoori momos, hot chai.",
  },
];

export function SeasonFieldNotes() {
  const [activeId, setActiveId] = useState(seasons[0].id);
  const active = seasons.find((season) => season.id === activeId) ?? seasons[0];
  const activeIndex = seasons.indexOf(active);
  const ActiveIcon = active.icon;

  return (
    <section
      aria-labelledby="season-heading"
      className="border-y border-forest-900/10 bg-ivory-50 py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-terracotta-700">
              <span className="h-px w-9 bg-terracotta-500/60" />
              A year in the hills
            </p>
            <h2
              id="season-heading"
              className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl"
            >
              A year, as the hills{" "}
              <span className="italic text-terracotta-600">serve it.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[0.8rem] leading-6 text-stone-500">
            Switch seasons to see what fills the shelf and what comes out of
            the kitchen. A rough guide — the hills set the schedule, not us.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <div
              role="group"
              aria-label="Choose a season"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2"
            >
              {seasons.map((season) => {
                const Icon = season.icon;
                const selected = season.id === active.id;

                return (
                  <button
                    key={season.id}
                    type="button"
                    onClick={() => setActiveId(season.id)}
                    aria-pressed={selected}
                    className={cn(
                      "group relative flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition-colors duration-200",
                      selected
                        ? "border-forest-900 bg-forest-900 text-ivory-50"
                        : "border-forest-900/12 bg-ivory-100 text-forest-950 hover:border-forest-900/30 hover:bg-ivory-200/60",
                    )}
                  >
                    <span className="flex w-full items-center justify-between gap-2">
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          selected ? "text-saffron-300" : "text-forest-700",
                        )}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-[0.55rem] font-bold uppercase tracking-[0.14em]",
                          selected ? "text-ivory-100/60" : "text-stone-500",
                        )}
                      >
                        {season.months}
                      </span>
                    </span>
                    <span className="mt-2 font-serif text-xl leading-none tracking-[-0.03em]">
                      {season.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-[0.7rem] leading-5 text-stone-500">
              Tap a season for the field note.
            </p>
          </div>

          <div aria-live="polite">
            <article
              key={active.id}
              className="hero-reveal relative overflow-hidden rounded-[1.8rem] border border-forest-900/12 bg-ivory-100 p-6 shadow-soft sm:p-8"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(24, 45, 35, 0.055) 31px, rgba(24, 45, 35, 0.055) 32px)",
                }}
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.22em] text-stone-500">
                    Field note No. 0{activeIndex + 1} · {active.months}
                  </p>
                  <span className="flex h-12 w-12 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-terracotta-600/50 text-terracotta-700">
                    <ActiveIcon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl leading-[1.02] tracking-[-0.035em] text-forest-950 sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 max-w-xl text-[0.92rem] leading-7 text-stone-600">
                  {active.note}
                </p>

                <div className="mt-6 border-t border-dashed border-forest-900/20 pt-5">
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-stone-500">
                    On the shelf
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {active.shelf.map((item) => (
                      <li
                        key={item.name}
                        className="inline-flex items-baseline gap-2 rounded-full border border-forest-900/15 bg-ivory-50 px-3.5 py-1.5"
                      >
                        <span className="text-[0.75rem] font-semibold text-forest-900">
                          {item.name}
                        </span>
                        <span className="font-hindi text-[0.65rem] text-terracotta-700">
                          {item.hi}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 flex items-start gap-2.5 text-[0.82rem] leading-6 text-stone-600">
                  <UtensilsCrossed
                    className="mt-1 h-4 w-4 shrink-0 text-terracotta-600"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  {active.kitchen}
                </p>

                <Link
                  href="/shop"
                  className="group mt-6 inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
                >
                  Find these in the pantry
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
