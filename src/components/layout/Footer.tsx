import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { GhostWord } from "@/components/ui/GhostWord";
import { Logo } from "@/components/ui/Logo";
import { buildGenericWhatsAppUrl } from "@/utils/whatsapp";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-deep pt-20">
      <div
        aria-hidden="true"
        className="bg-grid-technical-fine pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[140%] -translate-x-1/2 rounded-[100%] bg-blue-mid/10 blur-3xl"
      />
      <GhostWord
        className="pointer-events-none absolute -bottom-4 right-0 text-[15vw] lg:text-[9vw]"
        tone="white"
      >
        OCEAN
      </GhostWord>

      <Container className="relative">
        <div className="grid gap-14 pb-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo className="h-10 w-auto max-w-[210px] object-contain" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              {SITE.tagline}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan/70">
              {SITE.taglineShort}
            </p>

            <div className="mt-7 flex items-center gap-4">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da KITEVENTO"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-cyan hover:text-cyan"
              >
                <InstagramIcon className="size-4.5" />
              </a>
              <a
                href={buildGenericWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da KITEVENTO"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-cyan hover:text-cyan"
              >
                <MessageCircle className="size-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li><Link to="/" className="hover:text-cyan">Home</Link></li>
              <li><Link to="/equipamentos" className="hover:text-cyan">Equipamentos</Link></li>
              <li><Link to="/sobre" className="hover:text-cyan">Sobre</Link></li>
              <li><Link to="/contato" className="hover:text-cyan">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Categorias
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {categories.slice(0, 5).map((category) => (
                <li key={category.slug}>
                  <Link to={`/equipamentos?categoria=${category.slug}`} className="hover:text-cyan">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Contato
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li>{SITE.address}</li>
              <li>{SITE.email}</li>
              <li>
                <a href={buildGenericWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-cyan">
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-white/35 lg:flex-row lg:text-left">
          <p>© {new Date().getFullYear()} KITEVENTO — Todos os direitos reservados.</p>
          <p>Kite · Wave · Wing · Foil · Aulas · Trips</p>
        </div>
      </Container>
    </footer>
  );
}
