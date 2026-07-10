import { MessageCircle, Palette, PackageCheck } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Escolha pelo WhatsApp",
    text: "Chame a gente no WhatsApp, conte o que você procura e receba fotos, medidas e sugestões de modelos direto da fábrica.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Personalize tudo",
    text: "Defina tecido, cor, medida e configuração (retrátil, canto, chaise...). Fechamos o orçamento e o prazo antes de começar.",
  },
  {
    icon: PackageCheck,
    step: "03",
    title: "Fabricamos e entregamos",
    text: "Seu sofá é produzido na nossa fábrica e entregue montado na sua casa, em Goiânia e região, no prazo combinado.",
  },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="border-y border-primary/10 bg-cream py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-16">
        <div className="max-w-3xl">
          <p data-animate="fade" className="text-xs font-semibold uppercase tracking-widest text-accent">
            Como funciona
          </p>
          <h2
            data-animate="words"
            className="mt-4 text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Do primeiro contato à sala pronta, em três passos
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, step, title, text }) => (
            <article
              key={step}
              data-animate="fade"
              className="rounded-[22px] border border-primary/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(22,34,79,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-[14px] bg-primary text-white">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="text-sm font-semibold tracking-widest text-accent">{step}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-primary">{title}</h3>
              <p className="mt-3 leading-relaxed text-primary/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
