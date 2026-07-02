import { Seo } from "@/components/layout/Seo";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProduct } from "@/components/home/FeaturedProduct";
import { NeedGears } from "@/components/home/NeedGears";
import { TechnicalShowcase } from "@/components/home/TechnicalShowcase";
import { LessonsTrips } from "@/components/home/LessonsTrips";
import { BrandsMarquee } from "@/components/home/BrandsMarquee";
import { WhyUs } from "@/components/home/WhyUs";
import { FinalCta } from "@/components/home/FinalCta";

export function Home() {
  return (
    <>
      <Seo
        title="KITEVENTO — Kite | Wave | Wing | Foil | Aulas | Trips"
        description="Equipamentos de kite, wave, wing e foil selecionados para performance, segurança e evolução na água. Aulas e trips com atendimento consultivo via WhatsApp."
      />
      <Hero />
      <CategoryGrid />
      <FeaturedProduct />
      <NeedGears />
      <TechnicalShowcase />
      <LessonsTrips />
      <BrandsMarquee />
      <WhyUs />
      <FinalCta />
    </>
  );
}
