import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { StatusTag } from "@/components/ui/StatusTag";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GhostWord } from "@/components/ui/GhostWord";
import { SectionMarker } from "@/components/ui/SectionMarker";

export function TechnicalShowcase() {
  const product = products.find((p) => p.technicalShowcase);
  if (!product) return null;

  return (
    <section className="relative overflow-hidden bg-fog py-28">
      <GhostWord
        className="pointer-events-none absolute -right-8 bottom-0 text-[16vw] lg:text-[10vw]"
        tone="navy"
      >
        TECH SPECS
      </GhostWord>

      <Container className="relative">
        <SectionMarker index={4} label="Detalhe técnico" tone="light" className="mb-10" />

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="grid grid-cols-3 gap-3 lg:grid-cols-2">
            {product.images.map((img, i) =>
              i === 0 ? (
                <TiltCard
                  key={img}
                  intensity={4}
                  className="col-span-3 aspect-[16/10] overflow-hidden rounded-2xl bg-navy-deep lg:col-span-2"
                >
                  <FallbackImage
                    src={img}
                    alt={`${product.name} — imagem ${i + 1}`}
                    fit="contain"
                    reveal
                    className="size-full"
                  />
                </TiltCard>
              ) : (
                <div key={img} className="aspect-square overflow-hidden rounded-2xl bg-navy-deep">
                  <FallbackImage
                    src={img}
                    alt={`${product.name} — imagem ${i + 1}`}
                    fit="contain"
                    reveal
                    hoverZoom
                    className="size-full"
                  />
                </div>
              )
            )}
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center">
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-blue-deep">
              <span className="h-px w-8 bg-blue-deep" />
              Análise de performance
            </div>
            <h2 className="font-display text-3xl font-bold uppercase leading-tight text-navy sm:text-4xl">
              {product.name}
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <StatusTag status={product.status} discountPercent={product.discountPercent} />
              {product.sizes && (
                <span className="rounded-full border border-navy/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-navy/60">
                  {product.sizes.join(" / ")}
                </span>
              )}
              {product.modality && (
                <span className="rounded-full border border-navy/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-navy/60">
                  {product.modality}
                </span>
              )}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-navy/60">{product.description}</p>

            <ul className="mt-6 space-y-3 border-t border-navy/10 pt-6">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-navy/75">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-mid" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <WhatsAppButton productName={product.name} size="lg" />
              </MagneticButton>
              <Link
                to={`/produto/${product.slug}`}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy/70 hover:text-blue-mid"
              >
                Ver página completa
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
