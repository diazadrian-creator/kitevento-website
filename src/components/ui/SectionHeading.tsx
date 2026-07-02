import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <Reveal
      className={cn("max-w-2xl", isCenter && "mx-auto text-center", className)}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em]",
            isCenter && "justify-center",
            isLight ? "text-blue-deep" : "text-cyan"
          )}
        >
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "text-4xl leading-[1.05] font-bold uppercase sm:text-5xl",
          isLight ? "text-navy" : "text-white"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            isLight ? "text-navy/60" : "text-white/55"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
