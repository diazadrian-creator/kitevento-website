import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { usePointerFine } from "@/hooks/usePointerFine";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useCursorState } from "@/context/CursorContext";

export function CustomCursor() {
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();
  const { label, variant } = useCursorState();
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 28, stiffness: 320, mass: 0.4 });
  const ringY = useSpring(y, { damping: 28, stiffness: 320, mass: 0.4 });

  const active = pointerFine && !reducedMotion;

  useEffect(() => {
    if (!active) return;

    document.body.classList.add("cursor-none-desktop");

    function onMove(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    }
    function onLeave() {
      setVisible(false);
    }

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      document.body.classList.remove("cursor-none-desktop");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [active, x, y]);

  if (!active) return null;

  const expanded = Boolean(label);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full bg-cyan mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: expanded ? 4 : 6,
          height: expanded ? 4 : 6,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border border-cyan/70"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: expanded ? 88 : 32,
          height: expanded ? 88 : 32,
          opacity: visible ? 1 : 0,
          backgroundColor: expanded ? "rgba(0,212,255,0.1)" : "rgba(0,212,255,0)",
          borderColor:
            variant === "whatsapp" ? "rgba(0,212,255,0.9)" : "rgba(0,212,255,0.55)",
        }}
        transition={{ type: "spring", damping: 24, stiffness: 300 }}
      >
        {expanded && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-cyan"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
