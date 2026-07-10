const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const DEFAULT_MSG =
  process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG ??
  "Olá! Vi o site da Performance Estofados e gostaria de mais informações.";

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? DEFAULT_MSG);
  return `https://wa.me/${NUMBER}?text=${text}`;
}
