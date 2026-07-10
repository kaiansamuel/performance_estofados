import { AtSign, MapPin } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Footer() {
  return (
    <footer id="contato" className="overflow-hidden bg-primary-dark text-white">
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-20 sm:px-9 sm:pt-28 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2
              data-animate="words"
              className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Pronto para um sofá feito para a sua sala?
            </h2>
            <p data-animate="fade" className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">
              Fale direto com a fábrica. Orçamento sem compromisso, resposta
              rápida e um sofá do jeito que você imaginou.
            </p>
            <div data-animate="fade" className="mt-8">
              <WhatsAppButton location="footer" variant="light" size="lg" />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div data-animate="fade">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">
                Navegação
              </h4>
              <ul className="mt-4 space-y-3 text-white/70">
                <li><a href="#inicio" className="transition-colors hover:text-white">Início</a></li>
                <li><a href="#modelos" className="transition-colors hover:text-white">Modelos</a></li>
                <li><a href="#como-funciona" className="transition-colors hover:text-white">Como Funciona</a></li>
                <li><a href="#faq" className="transition-colors hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div data-animate="fade">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">
                Contato
              </h4>
              <ul className="mt-4 space-y-3 text-white/70">
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
                  Goiânia — GO
                </li>
                {/* PLACEHOLDER — Instagram/endereço completo pendentes do cliente (prd.md §9) */}
                <li className="flex items-center gap-2">
                  <AtSign className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
                  Instagram em breve
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-16 select-none whitespace-nowrap text-center text-[clamp(48px,9.5vw,200px)] font-bold leading-none tracking-[-0.065em] text-white/10"
        >
          PERFORMANCE
        </p>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-sm text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Performance Estofados — Goiânia/GO</p>
          <p>Fabricante, não revendedor.</p>
        </div>
      </div>
    </footer>
  );
}
