import type { ProductStatus } from "@/data/products";
import { statusLabels } from "@/data/products";
import { cn } from "@/utils/cn";

const styles: Record<ProductStatus, string> = {
  "pronta-entrega": "bg-cyan/10 text-cyan border-cyan/30",
  disponivel: "bg-blue-mid/15 text-cyan-soft border-blue-mid/40",
  promocao: "bg-orange-500/15 text-orange-300 border-orange-400/40",
  "sob-consulta": "bg-white/5 text-white/60 border-white/15",
};

export function StatusTag({
  status,
  discountPercent,
  className,
}: {
  status: ProductStatus;
  discountPercent?: number;
  className?: string;
}) {
  const label =
    status === "promocao" && discountPercent
      ? `${discountPercent}% OFF`
      : statusLabels[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em]",
        styles[status],
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
