import Image from "next/image";
import { ArrowDown } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import heroFabrica from "@/images/hero-fabrica.jpeg";

export default function Hero() {
  return (
    <section id="inicio" className="pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-5 sm:px-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-16">
        <div>
          <p
            data-animate="fade"
            className="mb-5 inline-flex items-center rounded-full border border-primary/15 bg-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary"
          >
            Fábrica própria em Goiânia
          </p>
          <h1
            data-animate="words"
            className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl lg:text-6xl xl:text-7xl xl:tracking-[-0.045em]"
          >
            Seu sofá sob medida, direto de quem fabrica
          </h1>
          <p data-animate="fade" className="mt-6 max-w-xl text-lg leading-relaxed text-primary/70">
            Escolha o tamanho, o tecido e a cor do seu sofá e receba em casa um
            móvel feito para o seu espaço — sem revendedor, sem intermediário.
            Fabricação própria em Goiânia, do corte à entrega.
          </p>
          <div data-animate="fade" className="mt-9 flex flex-wrap items-center gap-4">
            <WhatsAppButton location="hero" label="Fazer meu orçamento" size="lg" />
            <a
              href="#modelos"
              className="group inline-flex h-14 items-center gap-3 rounded-[18px] border border-primary/20 pl-6 pr-2.5 text-base font-semibold tracking-tight text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Ver modelos
              <span className="flex size-9 items-center justify-center rounded-[12px] bg-primary/5 text-primary">
                <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden />
              </span>
            </a>
          </div>
        </div>

        <div data-animate="fade" className="relative">
          <div className="overflow-hidden rounded-[28px] shadow-[0_30px_80px_-30px_rgba(22,34,79,0.4)]">
            <Image
              src={heroFabrica}
              alt="Sofá modular retrátil bege fabricado na Performance Estofados, fotografado dentro da fábrica"
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="h-auto w-full object-cover"
            />
          </div>
          <p className="absolute bottom-4 left-4 rounded-[14px] bg-white/90 px-4 py-2 text-xs font-semibold tracking-tight text-primary shadow-lg backdrop-blur sm:bottom-6 sm:left-6 sm:text-sm">
            Fotografado dentro da nossa fábrica
          </p>
        </div>
      </div>
    </section>
  );
}
