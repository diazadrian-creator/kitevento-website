import { Seo } from "@/components/layout/Seo";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { GhostWord } from "@/components/ui/GhostWord";
import { IMG, unsplash } from "@/data/images";
import { whyUs } from "@/data/homeSections";

export function About() {
  return (
    <>
      <Seo
        title="Sobre — KITEVENTO"
        description="Conheça a KITEVENTO: curadoria, atendimento especializado e vivência real em kite, wave, wing e foil."
      />

      <section className="relative overflow-hidden bg-navy-deep pb-24 pt-36">
        <div aria-hidden="true" className="bg-grid-technical absolute inset-0 opacity-30" />
        <GhostWord
          className="pointer-events-none absolute -right-6 top-10 hidden text-[10vw] lg:block"
          tone="white"
        >
          SOBRE
        </GhostWord>

        <Container className="relative grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-cyan">
              <span className="h-px w-8 bg-cyan" />
              A marca
            </div>
            <h1 className="font-display text-4xl font-black uppercase leading-tight text-white sm:text-5xl">
              Conectando você ao vento no mesmo movimento.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/60 sm:text-lg">
              A KITEVENTO nasceu da vivência real em água. Somos apaixonados por kite, wave,
              wing e foil — e transformamos essa vivência em curadoria de equipamento e
              atendimento consultivo, direto pelo WhatsApp, sem letras miúdas.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/60 sm:text-lg">
              Trabalhamos com as marcas mais respeitadas do esporte para equipar desde quem
              está dando os primeiros passos até quem já compete em alto nível.
            </p>
            <div className="mt-8">
              <WhatsAppButton size="lg" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
            <FallbackImage
              src={unsplash(IMG.lifestyleWalk, 1000)}
              alt="Vivência KITEVENTO na água"
              className="size-full"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-fog py-28">
        <Container>
          <SectionHeading eyebrow="Compromisso" title={whyUs.title} tone="light" align="center" />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-navy/10 bg-white p-7 shadow-[0_20px_50px_-35px_rgba(6,27,51,0.4)]">
                  <h3 className="font-display text-base font-bold uppercase text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/55">{card.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
