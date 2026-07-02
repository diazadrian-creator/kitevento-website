import { cn } from "@/utils/cn";

interface TechnicalGridProps {
  tone?: "dark" | "light";
  scanline?: boolean;
  fine?: boolean;
  className?: string;
}

/** Decorative technical grid + optional scanline sweep. Purely visual, non-interactive. */
export function TechnicalGrid({
  tone = "dark",
  scanline = false,
  fine = false,
  className,
}: TechnicalGridProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "absolute inset-0",
          fine ? "bg-grid-technical-fine" : "bg-grid-technical",
          tone === "light" && "opacity-[0.35] invert"
        )}
      />
      {scanline && (
        <div
          className={cn(
            "absolute inset-x-0 h-32 opacity-[0.06]",
            tone === "light"
              ? "bg-gradient-to-b from-transparent via-navy to-transparent"
              : "bg-gradient-to-b from-transparent via-cyan to-transparent"
          )}
          style={{ animation: "scan 9s linear infinite" }}
        />
      )}
    </div>
  );
}
