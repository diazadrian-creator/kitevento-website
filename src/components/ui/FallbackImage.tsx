import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/utils/cn";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Logo } from "./Logo";

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  /** cover crops to fill (cards); contain shows the full image (galleries/detail). */
  fit?: "cover" | "contain";
  /** Settles in (scale + opacity) the first time the image scrolls into view. */
  reveal?: boolean;
  /** Motion-driven hover zoom — use instead of CSS group-hover:scale to avoid transform conflicts. */
  hoverZoom?: boolean;
  /** Tailwind object-position utility (e.g. "object-right", "object-top") to favor part of the image. */
  position?: string;
}

export function FallbackImage({
  src,
  alt,
  className,
  loading = "lazy",
  fit = "cover",
  reveal = false,
  hoverZoom = false,
  position,
}: FallbackImageProps) {
  const [failed, setFailed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-deep to-navy-deep p-6 text-center",
          className
        )}
      >
        <Logo className="h-6 w-auto max-w-[130px] object-contain opacity-80" />
        <span className="line-clamp-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
          {alt}
        </span>
      </div>
    );
  }

  const animated = (reveal || hoverZoom) && !reducedMotion;

  return (
    <motion.img
      src={src}
      alt={alt}
      loading={loading}
      className={cn(fit === "cover" ? "object-cover" : "object-contain", position, className)}
      onError={() => setFailed(true)}
      initial={reveal && !reducedMotion ? { opacity: 0.001, scale: 1.12 } : undefined}
      whileInView={reveal && !reducedMotion ? { opacity: 1, scale: 1 } : undefined}
      viewport={reveal ? { once: true, margin: "-60px" } : undefined}
      whileHover={hoverZoom && !reducedMotion ? { scale: 1.08 } : undefined}
      transition={animated ? { duration: 0.9, ease: [0.16, 1, 0.3, 1] } : undefined}
    />
  );
}
