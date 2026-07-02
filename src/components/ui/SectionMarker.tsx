import { cn } from "@/utils/cn";

interface SectionMarkerProps {
  index: number;
  total?: number;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}

export function SectionMarker({
  index,
  total = 8,
  label,
  tone = "dark",
  className,
}: SectionMarkerProps) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em]",
        tone === "light" ? "text-navy/40" : "text-white/35",
        className
      )}
    >
      <span className={tone === "light" ? "text-blue-deep" : "text-cyan"}>{pad(index)}</span>
      <span className="h-px w-6 bg-current opacity-40" />
      <span>{label}</span>
      <span className="opacity-40">/ {pad(total)}</span>
    </div>
  );
}
