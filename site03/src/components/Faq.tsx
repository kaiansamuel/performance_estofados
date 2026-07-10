import { Plus } from "lucide-react";

const perguntas = [
  {
    q: "Qual o prazo de fabricação e entrega?",
    a: "O prazo depende do modelo e da personalização, mas é sempre combinado antes de fecharmos o pedido — você sabe a data antes de a fabricação começar. Em geral, sofás sob medida ficam prontos em poucas semanas.",
  },
  {
    q: "O sofá tem garantia?",
    a: "Sim. Todo sofá fabricado pela Performance Estofados tem garantia de fábrica contra defeitos de fabricação na estrutura, espuma e costura. Os detalhes são formalizados no fechamento do pedido.",
  },
  {
    q: "Posso escolher o tecido e a cor?",
    a: "Pode — essa é a ideia do sob medida. Trabalhamos com diversas opções de tecidos e cores, e você pode ver amostras antes de decidir. Se já tiver um tecido em mente, a gente avalia junto com você.",
  },
  {
    q: "Vocês entregam e montam?",
    a: "Sim. Entregamos e montamos na sua casa, em Goiânia e região. O valor e o prazo da entrega são combinados junto com o orçamento.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Aceitamos as principais formas de pagamento e combinamos as condições direto no WhatsApp, junto com o orçamento. Sem pegadinha: o valor fechado é o valor final.",
  },
  {
    q: "Posso retirar na fábrica?",
    a: "Pode. Se preferir, é só combinar a retirada direto na nossa fábrica em Goiânia na hora de fechar o pedido.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="border-y border-primary/10 bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p data-animate="fade" className="text-xs font-semibold uppercase tracking-widest text-accent">
              FAQ
            </p>
            <h2
              data-animate="words"
              className="mt-4 text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl"
            >
              Perguntas frequentes
            </h2>
            <p data-animate="fade" className="mt-5 leading-relaxed text-primary/70">
              Não achou sua resposta aqui? Chama a gente no WhatsApp que a
              gente resolve rapidinho.
            </p>
          </div>

          <div className="divide-y divide-primary/10">
            {perguntas.map(({ q, a }) => (
              <details key={q} data-animate="fade" className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-semibold tracking-tight text-primary">{q}</h3>
                  <Plus
                    className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </summary>
                <p className="mt-4 leading-relaxed text-primary/70">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
