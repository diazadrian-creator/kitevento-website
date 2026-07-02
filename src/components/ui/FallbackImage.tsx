import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  /** cover crops to fill (cards); contain shows the full image (galleries/detail). */
  fit?: "cover" | "contain";
}

export function FallbackImage({
  src,
  alt,
  className,
  loading = "lazy",
  fit = "cover",
}: FallbackImageProps) {
  const [failed, setFailed] = useState(false);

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

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={cn(fit === "cover" ? "object-cover" : "object-contain", className)}
      onError={() => setFailed(true)}
    />
  );
}
