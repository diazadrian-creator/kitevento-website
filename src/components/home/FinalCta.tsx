import { finalCta } from "@/data/homeSections";
import { IMG, unsplash } from "@/data/images";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ParallaxText } from "@/components/ui/ParallaxText";
import { GhostWord } from "@/components/ui/GhostWord";
import { TechnicalGrid } from "@/components/ui/TechnicalGrid";
import { SectionMarker } from "@/components/ui/SectionMarker";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-32">
      <ParallaxText speed={0.08} className="absolute inset-0">
        <FallbackImage
          src={unsplash(IMG.waveTexture, 1800)}
          alt="Textura de ondas do oceano"
          className="size-full opacity-25"
        />
      </ParallaxText>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
      <TechnicalGrid />
      <GhostWord
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[20vw] lg:text-[13vw]"
        tone="white"
      >
        CONTROL
      </GhostWord>

      <Container className="relative text-center">
        <Reveal className="mx-auto max-w-2xl">
          <SectionMarker index={8} label="Fale com a gente" className="mx-auto mb-6 w-fit" />
          <h2 className="font-display text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
            {finalCta.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/60 sm:text-lg">{finalCta.text}</p>
          <div className="mt-10 flex justify-center">
            <MagneticButton>
              <WhatsAppButton size="lg">{finalCta.cta}</WhatsAppButton>
            </MagneticButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
