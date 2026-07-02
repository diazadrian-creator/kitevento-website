import { cn } from "@/utils/cn";

interface TechnicalLabelProps {
  label: string;
  value: string;
  position: string;
  align?: "left" | "right";
  delay?: number;
}

export function TechnicalLabel({
  label,
  value,
  position,
  align = "left",
  delay = 0,
}: TechnicalLabelProps) {
  return (
    <div
      className={cn(
        "animate-rise absolute z-20 flex items-center gap-2.5",
        position,
        align === "right" && "flex-row-reverse text-right"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="h-px w-10 bg-gradient-to-r from-cyan/80 to-transparent" />
      <div className="rounded border border-cyan/25 bg-navy-deep/70 px-3 py-2 backdrop-blur-sm">
        <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-cyan/70">
          {label}
        </div>
        <div className="font-mono text-[12.5px] text-white">{value}</div>
      </div>
    </div>
  );
}
