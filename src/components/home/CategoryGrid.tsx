import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Feather,
  Gauge,
  GraduationCap,
  Link2,
  Package,
  Shield,
  Shirt,
  SlidersHorizontal,
  Waves,
  Wind,
} from "lucide-react";
import { categories, type CategoryIcon } from "@/data/categories";
import { resolveImage } from "@/data/images";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { GhostWord } from "@/components/ui/GhostWord";
import { TiltCard } from "@/components/ui/TiltCard";
import { SwipeHint } from "@/components/ui/SwipeHint";
import { useCursorHover } from "@/context/CursorContext";

const icons: Record<CategoryIcon, typeof Wind> = {
  wind: Wind,
  waves: Waves,
  shield: Shield,
  link: Link2,
  sliders: SlidersHorizontal,
  "wind-arrow": Wind,
  shirt: Shirt,
  package: Package,
  "graduation-cap": GraduationCap,
  plane: GraduationCap,
  feather: Feather,
  gauge: Gauge,
};

function CategoryCard({
  category,
  index,
  icon: Icon,
}: {
  category: (typeof categories)[number];
  index: number;
  icon: typeof Wind;
}) {
  const cursorProps = useCursorHover("VIEW");

  return (
    <TiltCard className="group aspect-[4/5]" intensity={6}>
      <Link
        {...cursorProps}
        to={
          category.slug === "aulas-trips"
            ? "/#aulas-trips"
            : `/equipamentos?categoria=${category.slug}`
        }
        className="relative flex size-full flex-col justify-end overflow-hidden rounded-2xl border border-navy/10 bg-navy shadow-[0_20px_50px_-25px_rgba(6,27,51,0.5)] transition-colors duration-500 group-hover:border-cyan/40"
      >
        <FallbackImage
          src={resolveImage(category.image, 700)}
          alt={category.name}
          position={category.imagePosition}
          reveal
          hoverZoom
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-navy-deep/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan/70">
            {String(index + 1).padStart(2, "0")}
          </span>
          <motion.span
            whileHover={{ rotate: -10, scale: 1.15 }}
            whileTap={{ rotate: -10, scale: 1.15 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <Icon className="size-5 text-cyan/80" strokeWidth={1.75} />
          </motion.span>
        </div>

        <div className="relative z-10 p-5">
          <h3 className="font-display text-lg font-bold uppercase text-white">
            {category.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs text-white/55">
            {category.description}
          </p>
          <div className="mt-3 flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-cyan opacity-0 transition-opacity group-hover:opacity-100">
            Explorar
            <ArrowUpRight className="size-3.5" />
          </div>
        </div>

        <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-cyan/0 transition-all duration-500 group-hover:ring-cyan/30" />
      </Link>
    </TiltCard>
  );
}

export function CategoryGrid() {
  const featured = categories.filter((c) => c.featuredOnHome);

  return (
    <section id="categorias" className="relative overflow-hidden bg-fog py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-technical-fine opacity-40 invert" />
      <GhostWord
        className="pointer-events-none absolute -left-4 top-6 text-[22vw] lg:text-[13vw]"
        tone="navy"
      >
        GEAR
      </GhostWord>

      <Container className="relative">
        <SectionHeading
          eyebrow="Catálogo — 01"
          title="Escolha seu equipamento"
          tone="light"
        />

        <SwipeHint label="Toque para explorar" tone="light" className="mt-6" />

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:mt-14 lg:grid-cols-4">
          {featured.map((category, i) => (
            <Reveal key={category.slug} delay={i * 0.05}>
              <CategoryCard category={category} index={i} icon={icons[category.icon]} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
