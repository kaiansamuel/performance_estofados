import { Factory, Ruler, Truck } from "lucide-react";

const items = [
  {
    icon: Factory,
    title: "Fábrica própria",
    text: "Você compra direto de quem fabrica. Sem revenda, sem intermediário — mais controle de qualidade e melhor preço.",
  },
  {
    icon: Ruler,
    title: "Sob medida de verdade",
    text: "Tamanho, tecido, cor e configuração escolhidos por você. O sofá é feito para o seu espaço, não o contrário.",
  },
  {
    icon: Truck,
    title: "Entrega e montagem em Goiânia",
    text: "Entregamos e montamos na sua casa, em Goiânia e região, com prazo combinado antes da fabricação.",
  },
];

export default function Diferenciais() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto grid w-full max-w-[1600px] gap-6 px-5 sm:px-9 md:grid-cols-3 lg:px-16">
        {items.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            data-animate="fade"
            className="rounded-[22px] border border-primary/10 bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(22,34,79,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span className="flex size-12 items-center justify-center rounded-[14px] bg-primary text-white">
              <Icon className="size-5" strokeWidth={1.5} aria-hidden />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-primary">{title}</h3>
            <p className="mt-3 leading-relaxed text-primary/70">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
