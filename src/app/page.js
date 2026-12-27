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
import ScrollReveal from "@/components/ScrollReveal";
import { PROFISSIONAL_FALLBACK, SITE_URL, SUBTITULOS_CATEGORIA } from "@/data/siteData";
import { AGENDAMENTO_URL, agruparPorCategoria, getProfissional, getServicos } from "@/lib/api";

export default async function HomePage() {
  const [profissionalApi, servicos] = await Promise.all([getProfissional(), getServicos()]);
  const profissional = { ...PROFISSIONAL_FALLBACK, ...(profissionalApi || {}) };
  const categorias = agruparPorCategoria(servicos);
  const apiForaDoAr = !profissionalApi && servicos.length === 0;

  const precos = servicos.map((s) => Number(s.preco)).filter(Number.isFinite);
  const telefoneDigitos = String(profissional.whatsapp_contato || "").replace(/\D/g, "");
  const rua = String(profissional.endereco || "")
    .replace(/,\s*Teresina\s*\/\s*PI\s*$/i, "")
    .trim();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${SITE_URL}/#negocio`,
    name: `${profissional.nome_profissional} — Massoterapia`,
    description:
      "Massagem relaxante, ventosaterapia, liberação miofascial, quiropraxia e Head Spa no Horto, em Teresina-PI. Atendimento com hora marcada pelo sistema de agendamento online.",
    slogan: "Desacelere. Seu corpo merece.",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/pacotes-assets/imagens/og-image.jpg`,
    logo: `${SITE_URL}/pacotes-assets/logo/logo-monograma-fundo-grafite.png`,
    telephone: telefoneDigitos ? `+55${telefoneDigitos.replace(/^55/, "")}` : undefined,
    priceRange: precos.length
      ? `R$ ${Math.min(...precos).toFixed(0)}–R$ ${Math.max(...precos).toFixed(0)}`
      : undefined,
    currenciesAccepted: "BRL",
    address: {
      "@type": "PostalAddress",
      streetAddress: rua,
      addressLocality: "Teresina",
      addressRegion: "PI",
      addressCountry: "BR",
    },
    areaServed: { "@type": "City", name: "Teresina" },
    sameAs: [profissional.instagram_url].filter(Boolean),
    hasMap: profissional.google_maps_url,
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: AGENDAMENTO_URL,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      name: "Agendar horário",
    },
    makesOffer: servicos.map((s) => ({
      "@type": "Offer",
      price: s.preco,
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      url: AGENDAMENTO_URL,
      itemOffered: { "@type": "Service", name: s.nome, description: s.descricao },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollReveal />
      <Header />
      <main id="inicio">
        <Hero />
        <Objectives categorias={categorias} />
        {categorias.map(({ categoria, servicos: lista }, i) => (
          <ServiceSection
            key={categoria.slug}
            id={i === 0 ? "servicos" : categoria.slug}
            tituloId={`titulo-${categoria.slug}`}
            titulo={categoria.nome}
            subtitulo={SUBTITULOS_CATEGORIA[categoria.slug]}
            categoriaSlug={categoria.slug}
            servicos={lista}
          />
        ))}
        {servicos.length === 0 && (
          <section className="secao" id="servicos" aria-labelledby="titulo-servicos">
            <div className="container">
              <p className="rotulo revela">Serviços</p>
              <h2 className="titulo-secao revela" id="titulo-servicos">Agende seu horário</h2>
              <p className="secao-apoio revela">
                {apiForaDoAr
                  ? "A lista de serviços está temporariamente indisponível aqui, mas o agendamento segue aberto."
                  : "Confira os serviços e horários disponíveis no sistema de agendamento."}
              </p>
              <a className="botao" href={AGENDAMENTO_URL}>Agendar horário</a>
            </div>
          </section>
        )}
        <HowItWorks />
        <About profissional={profissional} />
        <Location profissional={profissional} />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer profissional={profissional} />
    </>
  );
}
