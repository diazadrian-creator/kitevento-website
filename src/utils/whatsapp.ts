import { SITE } from "@/data/site";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappNumber}?text=${encoded}`;
}

export function buildGenericWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    "Olá, vim pelo site da KITEVENTO e gostaria de falar com um especialista."
  );
}

export function buildProductWhatsAppUrl(productName: string): string {
  return buildWhatsAppUrl(
    `Olá, vim pelo site da KITEVENTO e tenho interesse no produto ${productName}. Gostaria de saber disponibilidade, valor e condições.`
  );
}
