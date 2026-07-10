"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  location: "header" | "hero" | "band" | "footer";
  label?: string;
  message?: string;
  variant?: "primary" | "light";
  size?: "md" | "lg";
  className?: string;
};

export default function WhatsAppButton({
  location,
  label = "Falar no WhatsApp",
  message,
  variant = "primary",
  size = "md",
  className = "",
}: Props) {
  const base =
    "group inline-flex items-center gap-3 font-semibold tracking-tight transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  const variants = {
    primary:
      "bg-gradient-to-br from-secondary via-primary to-primary-dark text-white shadow-[0_12px_30px_-10px_rgba(22,34,79,0.55)] hover:shadow-[0_18px_40px_-12px_rgba(22,34,79,0.65)]",
    light:
      "bg-white text-primary shadow-[0_12px_30px_-10px_rgba(0,0,0,0.35)] hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]",
  };

  const sizes = {
    md: "h-12 rounded-[16px] pl-5 pr-2 text-sm",
    lg: "h-14 rounded-[18px] pl-6 pr-2.5 text-base",
  };

  const capsule = {
    primary: "bg-white/15 text-white",
    light: "bg-primary/10 text-primary",
  };

  function handleClick() {
    window.gtag?.("event", "whatsapp_click", {
      event_category: "lead",
      event_label: location,
    });
  }

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener"
      onClick={handleClick}
      aria-label={`${label} — abre conversa no WhatsApp`}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {label}
      <span
        className={`flex size-9 items-center justify-center rounded-[12px] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none ${capsule[variant]}`}
      >
        <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden />
      </span>
    </a>
  );
}
