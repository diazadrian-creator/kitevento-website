import { motion } from "motion/react";
import { cn } from "@/utils/cn";

export function SwipeHint({
  label = "Toque e arraste",
  tone = "dark",
  className,
}: {
  label?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] sm:hidden",
        tone === "dark"
          ? "border-white/10 bg-white/5 text-white/50"
          : "border-navy/15 bg-navy/5 text-navy/60",
        className
      )}
    >
      <motion.span
        className="flex size-1.5 rounded-full bg-cyan"
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
      {label}
    </div>
  );
}
