import { MessageCircle } from "lucide-react";
import { buildGenericWhatsAppUrl } from "@/utils/whatsapp";
import { useCursorHover } from "@/context/CursorContext";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function FloatingWhatsApp() {
  const cursorProps = useCursorHover("WHATSAPP", "whatsapp");

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <MagneticButton strength={0.25}>
        <a
          {...cursorProps}
          href={buildGenericWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          className="relative flex size-14 items-center justify-center rounded-full bg-cyan text-ink shadow-[0_8px_30px_rgba(0,212,255,0.45)] transition-transform hover:scale-105"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-cyan/60" />
          <MessageCircle className="size-6" strokeWidth={2.5} />
        </a>
      </MagneticButton>
    </div>
  );
}
