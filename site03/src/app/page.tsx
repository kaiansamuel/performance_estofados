import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Diferenciais from "@/components/Diferenciais";
import NossaFabrica from "@/components/NossaFabrica";
import CtaBand from "@/components/CtaBand";
import ComoFunciona from "@/components/ComoFunciona";
import Depoimentos from "@/components/Depoimentos";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <Diferenciais />
        <NossaFabrica />
        <CtaBand
          location="band"
          title="Pronto para o seu sofá sob medida?"
          text="Conte para a gente como é o seu espaço e receba um orçamento direto da fábrica, sem compromisso."
        />
        <ComoFunciona />
        <Depoimentos />
        <Faq />
      </main>
      <Footer />
      <ScrollAnimations />
    </>
  );
}
