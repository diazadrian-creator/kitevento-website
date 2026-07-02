import { motion } from "motion/react";
import { brands } from "@/data/brands";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { useCursorHover } from "@/context/CursorContext";

function BrandWord({ name }: { name: string }) {
  const cursorProps = useCursorHover("VIEW");

  return (
    <motion.span
      {...cursorProps}
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="font-display text-3xl font-black uppercase tracking-tight text-white/25 transition-colors hover:text-cyan sm:text-4xl"
    >
      {name}
    </motion.span>
  );
}

export function BrandsMarquee() {
  const loop = [...brands, ...brands];

  return (
    <section id="marcas" className="relative bg-ink py-24">
      <Container>
        <SectionHeading eyebrow="Marcas — 06" title="Marcas que trabalhamos" align="center" />
      </Container>

      <div className="relative mt-14 overflow-hidden mask-fade-r">
        <div className="animate-marquee flex w-max items-center gap-16">
          {loop.map((brand, i) => (
            <BrandWord key={`${brand.slug}-${i}`} name={brand.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
