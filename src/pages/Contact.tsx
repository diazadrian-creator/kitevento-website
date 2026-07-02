import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Seo } from "@/components/layout/Seo";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { SITE } from "@/data/site";
import { buildGenericWhatsAppUrl } from "@/utils/whatsapp";

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Atendimento consultivo direto",
    href: buildGenericWhatsAppUrl(),
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: SITE.instagramHandle,
    href: SITE.instagramUrl,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: MapPin,
    label: "Localização",
    value: SITE.address,
    href: undefined,
  },
];

export function Contact() {
  return (
    <>
      <Seo
        title="Contato — KITEVENTO"
        description="Fale com a KITEVENTO pelo WhatsApp, Instagram ou e-mail e receba orientação direta antes de comprar seu equipamento."
      />

      <section className="relative overflow-hidden bg-navy-deep pb-28 pt-36">
        <div aria-hidden="true" className="bg-grid-technical absolute inset-0 opacity-30" />
        <Container className="relative">
          <Reveal className="max-w-xl">
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-cyan">
              <span className="h-px w-8 bg-cyan" />
              Fale com a gente
            </div>
            <h1 className="font-display text-4xl font-black uppercase leading-tight text-white sm:text-5xl">
              Vamos falar sobre o seu próximo equipamento.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/60 sm:text-lg">
              Atendimento consultivo, sem letras miúdas. Conte seu nível, seu peso e a condição
              de vento do seu spot que te indicamos o equipamento certo.
            </p>
            <div className="mt-8">
              <WhatsAppButton size="lg" />
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel, i) => {
              const Icon = channel.icon;
              const content = (
                <>
                  <Icon className="size-5 text-cyan" strokeWidth={1.75} />
                  <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                    {channel.label}
                  </div>
                  <div className="mt-1 text-sm text-white/75">{channel.value}</div>
                </>
              );

              return (
                <Reveal key={channel.label} delay={i * 0.06}>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-cyan/30"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                      {content}
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
