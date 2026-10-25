import { cn } from "@/lib/utils";

export function MountainMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-10 w-10", className)}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="23" fill="#182d23" />
      <circle
        cx="24"
        cy="24"
        r="22.2"
        fill="none"
        stroke="#f7f1e5"
        strokeOpacity="0.25"
      />
      <circle cx="33" cy="15" r="4.2" fill="#e4b763" />
      <path
        d="M5 34.5 17.5 18l7 9.2 5-6.2L43 34.5H5Z"
        fill="#f7f1e5"
      />
      <path
        d="M5 37 16 25l6.5 8 5-6 11 10H5Z"
        fill="#dce8de"
        opacity="0.92"
      />
      <path
        d="M21 37c3-3.6 6.4-4.5 10-2.6"
        stroke="#e4b763"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
