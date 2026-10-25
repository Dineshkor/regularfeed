import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-forest-900 text-ivory-50 shadow-[0_14px_35px_-18px_rgba(14,29,22,0.9)] hover:bg-forest-800",
  accent:
    "bg-terracotta-600 text-ivory-50 shadow-[0_14px_35px_-18px_rgba(135,60,40,0.8)] hover:bg-terracotta-700",
  outline:
    "border border-forest-900/25 bg-transparent text-forest-950 hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50",
  ghost: "text-forest-950 hover:bg-forest-900/5",
  saffron: "bg-saffron-400 text-forest-950 hover:bg-saffron-300",
} as const;

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-base",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] transition-[transform,background-color,color,border-color,box-shadow] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}
