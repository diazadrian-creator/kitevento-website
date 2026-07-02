import type { ReactNode } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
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
  /** Slow, discreet breathing glow — reserved for the primary WhatsApp CTA. */
  pulse?: boolean;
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
  pulse = false,
}: ButtonProps) {
  const reducedMotion = usePrefersReducedMotion();
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10">{icon}</span>}
    </>
  );

  const tapProps = reducedMotion
    ? {}
    : { whileTap: { scale: 0.94 }, whileHover: { scale: 1.02 } };

  const pulseProps =
    pulse && !reducedMotion
      ? {
          animate: {
            boxShadow: [
              "0 0 0px 0px rgba(0,212,255,0.35)",
              "0 0 22px 5px rgba(0,212,255,0.28)",
              "0 0 0px 0px rgba(0,212,255,0.35)",
            ],
          },
          transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" as const },
        }
      : {};

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        {...tapProps}
        {...pulseProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...tapProps}
      {...pulseProps}
    >
      {content}
    </motion.button>
  );
}
