import { cn } from "@/utils/cn";

const toneClass = {
  white: "text-ghost",
  cyan: "text-ghost-cyan",
  navy: "text-ghost-navy",
} as const;

export function GhostWord({
  children,
  className,
  tone = "white",
}: {
  children: string;
  className?: string;
  tone?: "white" | "cyan" | "navy";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "select-none font-display font-black uppercase leading-none",
        toneClass[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
