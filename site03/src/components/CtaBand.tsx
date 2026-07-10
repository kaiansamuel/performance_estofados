import WhatsAppButton from "@/components/WhatsAppButton";

type Props = {
  location: "band" | "footer";
  title: string;
  text: string;
};

export default function CtaBand({ location, title, text }: Props) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-16">
        <div className="rounded-[34px] bg-gradient-to-br from-secondary via-primary to-primary-dark px-8 py-14 text-center sm:px-14 sm:py-20">
          <h2
            data-animate="words"
            className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <p data-animate="fade" className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {text}
          </p>
          <div data-animate="fade" className="mt-9 flex justify-center">
            <WhatsAppButton location={location} label="Fazer meu orçamento" variant="light" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
