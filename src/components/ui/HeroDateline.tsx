import type { ReactNode } from "react";

export function HeroDateline({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-3 text-saffron-200">
      <svg
        viewBox="0 0 44 12"
        className="h-3 w-11 shrink-0 text-saffron-300/80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M1 9C6 9 7 3 12 3C17 3 18 8 23 8C28 8 29 2 34 2C39 2 40 9 43 9" />
      </svg>
      <span className="font-serif text-[1.05rem] italic leading-none tracking-[-0.01em]">
        {children}
      </span>
    </span>
  );
}
