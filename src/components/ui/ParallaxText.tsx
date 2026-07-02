import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/utils/cn";

interface ParallaxTextProps {
  children: ReactNode;
  /** Positive drifts down slower than scroll, negative drifts up. */
  speed?: number;
  className?: string;
}

/** Drifts its children vertically relative to page scroll — used for background ghost words / depth layers. */
export function ParallaxText({ children, speed = -0.15, className }: ParallaxTextProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => (reducedMotion ? 0 : v * speed));

  return (
    <motion.div style={{ y }} className={cn(className)}>
      {children}
    </motion.div>
  );
}
