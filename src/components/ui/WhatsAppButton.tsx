import { MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { buildGenericWhatsAppUrl, buildProductWhatsAppUrl, buildWhatsAppUrl } from "@/utils/whatsapp";
import { useCursorHover } from "@/context/CursorContext";

interface WhatsAppButtonProps {
  productName?: string;
  message?: string;
  variant?: "solid" | "outline" | "ghost";
  size?: "md" | "lg";
  className?: string;
  children?: string;
}

export function WhatsAppButton({
  productName,
  message,
  variant = "solid",
  size = "md",
  className,
  children,
}: WhatsAppButtonProps) {
  const href = message
    ? buildWhatsAppUrl(message)
    : productName
      ? buildProductWhatsAppUrl(productName)
      : buildGenericWhatsAppUrl();

  const cursorProps = useCursorHover("WHATSAPP", "whatsapp");

  return (
    <Button
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      size={size}
      className={className}
      icon={<MessageCircle className="size-4" strokeWidth={2.5} />}
      pulse
      {...cursorProps}
    >
      {children ?? "Falar no WhatsApp"}
    </Button>
  );
}
