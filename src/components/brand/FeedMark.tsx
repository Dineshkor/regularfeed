import { cn } from "@/lib/utils";

/**
 * Regular Feed mark: a bowl heaped with hills under a rising sun — food from
 * the hills, served every day. Kept to a few solid shapes so it reads at
 * favicon size. The favicon (src/app/icon.svg) uses the same artwork.
 */
export function FeedMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-10 w-10", className)}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="23" fill="#182d23" />
      <circle cx="24" cy="24" r="22.2" fill="none" stroke="#f7f1e5" strokeOpacity="0.25" />
      <circle cx="31.5" cy="13" r="3.8" fill="#efce8b" />
      <path d="M10 27 17 17.5l4.6 5.2L27 14.5l6.4 9.4 2.4-2.6L39 27H10Z" fill="#f7f1e5" />
      <path d="M12.5 27 19 21.8l4 3.2 5.2-5 5.4 7H12.5Z" fill="#dce8de" />
      <path d="M8 27h32c0 7.2-7.2 11.6-16 11.6S8 34.2 8 27Z" fill="#d29a3d" />
      <path d="M8 27h32" stroke="#182d23" strokeWidth="1.3" />
      <path d="M13.5 31.5c2.6 2.4 6.2 3.6 10.5 3.6" stroke="#f6e1b3" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M19.5 38.4h9l-1 2.1h-7l-1-2.1Z" fill="#d29a3d" />
    </svg>
  );
}
