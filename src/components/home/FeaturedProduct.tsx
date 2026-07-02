import { getFeaturedProduct } from "@/data/products";
import { brands } from "@/data/brands";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { StatusTag } from "@/components/ui/StatusTag";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { GhostWord } from "@/components/ui/GhostWord";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Container } from "@/components/ui/Container";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { TechnicalGrid } from "@/components/ui/TechnicalGrid";

export function FeaturedProduct() {
  const product = getFeaturedProduct();
  const brand = brands.find((b) => b.slug === product.brand);

  return (
    <section className="relative overflow-hidden bg-navy-deep py-28">
      <TechnicalGrid />
      <GhostWord
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 text-[18vw] lg:text-[11vw]"
        tone="white"
      >
        DESTAQUE
      </GhostWord>

      <Container className="relative">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <SectionMarker index={3} label="Destaque da semana" className="mb-4" />
            <h2 className="max-w-lg font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
              {product.name}
            </h2>
          </div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="relative">
            <TiltCard intensity={6} className="mx-auto block max-w-lg">
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-navy-deep">
                <FallbackImage
                  src={product.images[0]}
                  alt={product.name}
                  fit="contain"
                  reveal
                  className="size-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent" />
              </div>
            </TiltCard>

            <TechnicalLabel
              label="Modalidade"
              value={product.modality ?? "—"}
              position="left-0 top-6 sm:-left-6"
            />
            <TechnicalLabel
              label="Status"
              value={product.sizes ? product.sizes.join(" / ") : "Sob consulta"}
              position="right-0 bottom-24 sm:-right-6"
              align="right"
              delay={150}
            />
            <TechnicalLabel
              label="Entrega"
              value="Pronta entrega"
              position="left-4 bottom-6"
              delay={300}
            />
          </Reveal>

          <Reveal delay={0.1} className="space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <StatusTag status={product.status} discountPercent={product.discountPercent} />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan/70">
                {brand?.name}
              </span>
            </div>

            <ul className="space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-2">
              <MagneticButton>
                <WhatsAppButton productName={product.name} size="lg">
                  Consultar disponibilidade
                </WhatsAppButton>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
