import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Objectives from "@/components/Objectives";
import ServiceSection from "@/components/ServiceSection";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollReveal from "@/components/ScrollReveal";
import {
  SERVICES_ALIVIO,
  SERVICES_HEAD_SPA,
  SERVICES_RELAX,
} from "@/data/siteData";

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main id="inicio">
        <Hero />
        <Objectives />
        <ServiceSection
          id="servicos"
          tituloId="titulo-relaxar"
          titulo="Para relaxar"
          subtitulo="Preço e duração na frente, sem surpresa."
          servicos={SERVICES_RELAX}
        />
        <ServiceSection
          id="alivio"
          tituloId="titulo-alivio"
          titulo="Alívio de tensões"
          subtitulo="Força com técnica, para o corpo voltar a se mover bem."
          servicos={SERVICES_ALIVIO}
        />
        <ServiceSection
          id="head-spa"
          tituloId="titulo-head-spa"
          titulo="Ritual Head Spa"
          subtitulo="Uma pausa para a cabeça — e para o corpo inteiro."
          servicos={SERVICES_HEAD_SPA}
          doisColunas
          mostrarCatalogo
        />
        <HowItWorks />
        <About />
        <Location />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}