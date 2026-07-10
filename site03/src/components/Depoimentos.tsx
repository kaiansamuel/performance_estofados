import { Quote } from "lucide-react";

/*
 * PLACEHOLDER — depoimentos fictícios definidos no prd.md §9 para o lançamento.
 * Substituir por depoimentos reais assim que o cliente coletar.
 */
const depoimentos = [
  {
    nome: "Marta Rezende",
    local: "Setor Bueno, Goiânia",
    texto:
      "Comprei um sofá retrátil sob medida porque a sala tinha um formato meio complicado. A Performance mediu tudo certinho e o sofá ficou perfeito no espaço. Atendimento direto, sem enrolação.",
  },
  {
    nome: "Carlos Eduardo Alves",
    local: "Jardim Goiás, Goiânia",
    texto:
      "Troquei o estofado da sala inteira com eles. Gostei de saber que é tudo fabricado ali mesmo, dá outra confiança. O prazo foi cumprido e o acabamento é muito bom.",
  },
  {
    nome: "Fernanda Lopes",
    local: "Aparecida de Goiânia",
    texto:
      "Pedi um sofá de canto com um tecido específico que eu já tinha em mente. Conseguiram fazer exatamente como eu queria. Recomendo para quem quer fugir do sofá padrão de loja.",
  },
];

export default function Depoimentos() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-16">
        <div className="max-w-3xl">
          <p data-animate="fade" className="text-xs font-semibold uppercase tracking-widest text-accent">
            Depoimentos
          </p>
          <h2
            data-animate="words"
            className="mt-4 text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Quem já recebeu o sofá em casa
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {depoimentos.map(({ nome, local, texto }) => (
            <article
              key={nome}
              data-animate="fade"
              className="flex flex-col rounded-[22px] border border-primary/10 bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(22,34,79,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Quote className="size-6 text-accent" strokeWidth={1.5} aria-hidden />
              <blockquote className="mt-5 flex-1 leading-relaxed text-primary/80">
                “{texto}”
              </blockquote>
              <footer className="mt-6">
                <p className="font-semibold tracking-tight text-primary">{nome}</p>
                <p className="text-sm text-primary/60">{local}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
