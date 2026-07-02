import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "solid" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-display uppercase tracking-[0.06em] font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyan focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  solid:
    "bg-cyan text-ink hover:bg-cyan-soft shadow-[0_0_0_0_rgba(0,212,255,0.5)] hover:shadow-[0_0_32px_4px_rgba(0,212,255,0.35)]",
  outline:
    "border border-white/25 text-white hover:border-cyan hover:text-cyan bg-white/[0.02]",
  ghost: "text-white/80 hover:text-cyan",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-[13px]",
  lg: "px-8 py-4 text-sm",
};

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  type?: "button" | "submit";
}

export function Button({
  variant = "solid",
  size = "md",
  children,
  className,
  icon,
  href,
  target,
  rel,
  onClick,
  onMouseEnter,
  onMouseLeave,
  type = "button",
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {content}
    </button>
  );
}
