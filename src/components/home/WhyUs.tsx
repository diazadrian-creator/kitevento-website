import {
  Compass,
  MessageCircle,
  PackageCheck,
  Ruler,
  UserCheck,
  Wind,
} from "lucide-react";
import { whyUs } from "@/data/homeSections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionMarker } from "@/components/ui/SectionMarker";

const icons = [Compass, UserCheck, PackageCheck, Ruler, Wind, MessageCircle];

export function WhyUs() {
  return (
    <section className="relative bg-fog py-28">
      <Container>
        <SectionMarker index={7} label="Diferenciais" tone="light" className="mb-6 justify-center lg:justify-start" />
        <SectionHeading title={whyUs.title} tone="light" align="center" />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.cards.map((card, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={card.title} delay={i * 0.06}>
                <TiltCard intensity={5} className="group h-full">
                  <div className="h-full rounded-2xl border border-navy/10 bg-white p-7 shadow-[0_20px_50px_-35px_rgba(6,27,51,0.4)] transition-colors duration-500 group-hover:border-blue-mid/30">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-navy transition-transform duration-500 group-hover:-rotate-6 group-hover:bg-blue-mid">
                      <Icon className="size-5.5 text-cyan" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold uppercase text-navy">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy/55">{card.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
