import { lessonsTrips } from "@/data/homeSections";
import { unsplash } from "@/data/images";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GhostWord } from "@/components/ui/GhostWord";
import { TechnicalGrid } from "@/components/ui/TechnicalGrid";
import { SwipeHint } from "@/components/ui/SwipeHint";
import { useCursorHover } from "@/context/CursorContext";

function TripCard({
  card,
  className,
}: {
  card: (typeof lessonsTrips.cards)[number];
  className?: string;
}) {
  const cursorProps = useCursorHover("VIEW");

  return (
    <TiltCard intensity={5} className={className}>
      <div
        {...cursorProps}
        className="group relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 transition-colors duration-500 hover:border-cyan/30"
      >
        <FallbackImage
          src={unsplash(card.image, 700)}
          alt={card.title}
          reveal
          hoverZoom
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-navy-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-transparent" />
        <div className="relative z-10 p-5">
          <h3 className="font-display text-lg font-bold uppercase text-white">{card.title}</h3>
          <p className="mt-1.5 text-xs text-white/60">{card.description}</p>
        </div>
      </div>
    </TiltCard>
  );
}

export function LessonsTrips() {
  return (
    <section id="aulas-trips" className="relative overflow-hidden bg-navy py-28">
      <TechnicalGrid />
      <GhostWord
        className="pointer-events-none absolute -left-6 bottom-2 text-[18vw] lg:text-[11vw]"
        tone="cyan"
      >
        EXPERIENCE
      </GhostWord>

      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Vivência — 05" title={lessonsTrips.title} className="max-w-xl" />
          <MagneticButton>
            <WhatsAppButton
              message="Olá, vim pelo site da KITEVENTO e quero saber mais sobre aulas e trips."
              size="lg"
            >
              {lessonsTrips.cta}
            </WhatsAppButton>
          </MagneticButton>
        </div>

        <SwipeHint label="Explore as experiências" className="mt-6" />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
          {lessonsTrips.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.06} className={i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}>
              <TripCard card={card} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
