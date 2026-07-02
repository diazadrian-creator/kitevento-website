import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { brands } from "@/data/brands";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { StatusTag } from "@/components/ui/StatusTag";
import { TiltCard } from "@/components/ui/TiltCard";
import { useCursorHover } from "@/context/CursorContext";
import { buildProductWhatsAppUrl } from "@/utils/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  const brand = brands.find((b) => b.slug === product.brand);
  const viewCursor = useCursorHover("VIEW");
  const whatsappCursor = useCursorHover("WHATSAPP", "whatsapp");

  return (
    <TiltCard intensity={5} className="group h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition-colors duration-500 group-hover:border-cyan/30 group-hover:bg-white/[0.04]">
        <Link
          {...viewCursor}
          to={`/produto/${product.slug}`}
          className="relative block aspect-[4/5] overflow-hidden"
        >
          <FallbackImage
            src={product.images[0]}
            alt={product.name}
            className="size-full transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
          <div className="absolute left-3 top-3">
            <StatusTag status={product.status} discountPercent={product.discountPercent} />
          </div>
          {product.sizes && (
            <div className="absolute bottom-3 right-3 rounded border border-white/15 bg-ink/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white/70 backdrop-blur-sm">
              {product.sizes.join(" / ")}
            </div>
          )}
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cyan/0 transition-all duration-500 group-hover:ring-cyan/25" />
        </Link>

        <div className="flex flex-1 flex-col p-5">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-cyan/70">
            {brand?.name ?? product.brand}
          </div>
          <h3 className="mt-1.5 font-display text-base font-bold uppercase leading-snug text-white">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-white/45">{product.modality ?? product.category}</p>

          <div className="mt-5 flex items-center gap-2">
            <Link
              to={`/produto/${product.slug}`}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white/80 transition-colors hover:border-cyan hover:text-cyan"
            >
              Ver detalhes
              <ArrowUpRight className="size-3.5" />
            </Link>
            <a
              {...whatsappCursor}
              href={buildProductWhatsAppUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar no WhatsApp sobre ${product.name}`}
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan transition-colors hover:bg-cyan hover:text-ink"
            >
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
