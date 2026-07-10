"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import logo from "@/images/logo-performance.jpeg";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#modelos", label: "Modelos" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/10 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-[1600px] items-center justify-between px-5 sm:px-9 lg:px-16">
        <a href="#inicio" aria-label="Performance Estofados — voltar ao início">
          {/* Logo JPEG com fundo branco — header claro até o cliente enviar versão transparente */}
          <Image src={logo} alt="Performance Estofados" className="h-11 w-auto" priority />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-tight text-primary/70 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton location="header" />
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex size-11 items-center justify-center rounded-[12px] text-primary lg:hidden"
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Navegação principal (mobile)"
          className="border-t border-primary/10 bg-white px-5 pb-6 pt-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-[12px] px-3 py-3 text-base font-medium tracking-tight text-primary/80 hover:bg-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 px-3" onClick={() => setOpen(false)}>
            <WhatsAppButton location="header" className="w-full justify-between" />
          </div>
        </nav>
      )}
    </header>
  );
}
