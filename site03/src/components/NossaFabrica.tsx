import Image from "next/image";
import heroFabrica from "@/images/hero-fabrica.jpeg";
import fabricaChaise from "@/images/fabrica-chaise.jpeg";

export default function NossaFabrica() {
  return (
    <section id="modelos" className="border-y border-primary/10 bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-16">
        <div className="max-w-3xl">
          <p
            data-animate="fade"
            className="text-xs font-semibold uppercase tracking-widest text-accent"
          >
            Nossa fábrica
          </p>
          <h2
            data-animate="words"
            className="mt-4 text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Feito aqui, do corte da espuma ao acabamento final
          </h2>
          <p data-animate="fade" className="mt-5 text-lg leading-relaxed text-primary/70">
            Estas fotos são reais, tiradas dentro da nossa fábrica em Goiânia.
            Cada sofá nasce aqui — e é por isso que conseguimos personalizar
            medida, tecido e configuração sem cobrar como uma loja de shopping.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <figure data-animate="fade" className="overflow-hidden rounded-[28px]">
            <Image
              src={heroFabrica}
              alt="Sofá modular retrátil bege em três módulos, com máquina de costura industrial ao fundo"
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02] motion-reduce:transition-none"
            />
            <figcaption className="sr-only">Sofá modular retrátil fabricado na Performance Estofados</figcaption>
          </figure>
          <figure data-animate="fade" className="overflow-hidden rounded-[28px]">
            <Image
              src={fabricaChaise}
              alt="Sofá em configuração de canto com chaise, mesmo tecido bege, dentro da fábrica"
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02] motion-reduce:transition-none"
            />
            <figcaption className="sr-only">Configuração em L com chaise fabricada na Performance Estofados</figcaption>
          </figure>
        </div>

        <p data-animate="fade" className="mt-6 text-sm text-primary/50">
          O mesmo modelo, em duas configurações diferentes — retrátil reto e canto com chaise.
          Novos modelos e tecidos entram na galeria em breve.
        </p>
      </div>
    </section>
  );
}
