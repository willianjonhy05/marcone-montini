export const SITE_URL = "https://marconemontini.com.br"; // Troque pelo domínio definitivo
export const WHATSAPP_NUMBER = "5586981850719";

export const buildWhatsAppUrl = (message = "Olá! Quero agendar um horário.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const OBJECTIVES = [
  { href: "#servicos", nome: "Relaxar", desc: "desligar do estresse" },
  { href: "#alivio", nome: "Aliviar tensões", desc: "dor e rigidez" },
  { href: "#alivio", nome: "Recuperar", desc: "pós-treino e rotina" },
  { href: "#head-spa", nome: "Ritual Head Spa", desc: "cabeça, pescoço e ombros" },
];

export const SERVICES_RELAX = [
  {
    titulo: "Massagem Relaxante",
    descricao: "Movimentos suaves para desligar do estresse.",
    preco: "R$ 120,00 • 45 min",
    mensagem: "Olá! Quero agendar: Massagem Relaxante (45 min).",
    imagem: "/pacote-assets/imagens/servico-relaxante.jpg",
    alt: "Massagem relaxante nas costas e no pescoço",
    variante: "relaxante",
  },
  {
    titulo: "Relaxante Profunda",
    descricao: "1h30 de relaxamento profundo, corpo todo.",
    preco: "R$ 240,00 • 1h30",
    mensagem: "Olá! Quero agendar: Relaxante Profunda (1h30).",
    imagem: "/pacote-assets/imagens/servico-relaxante-profunda.jpg",
    alt: "Atendimento de massagem relaxante profunda",
    variante: "relaxante",
  },
  {
    titulo: "Ventosa e Relaxante Corpo Todo",
    descricao: "Óleos essenciais e ventosas com massagem no corpo todo.",
    preco: "R$ 170,00 • 60 min",
    mensagem: "Olá! Quero agendar: Ventosa e Relaxante Corpo Todo (60 min).",
    imagem: "/pacote-assets/imagens/servico-ventosa-relaxante.jpg",
    alt: "Ventosas aplicadas durante massagem relaxante",
    variante: "relaxante",
  },
  {
    titulo: "Drenagem Linfática",
    descricao: "Leveza e menos inchaço, toque direcionado.",
    preco: "R$ 170,00 • 60 min",
    mensagem: "Olá! Quero agendar: Drenagem Linfática (60 min).",
    imagem: "/pacote-assets/imagens/servico-drenagem.jpg",
    alt: "Drenagem linfática com movimentos leves",
    variante: "relaxante",
  },
  {
    titulo: "Massagem Modeladora",
    descricao: "Movimentos firmes no contorno corporal.",
    preco: "R$ 170,00 • 60 min",
    mensagem: "Olá! Quero agendar: Massagem Modeladora (60 min).",
    imagem: "/pacote-assets/imagens/servico-modeladora.jpg",
    alt: "Massagem modeladora com movimentos firmes",
    variante: "relaxante",
  },
  {
    titulo: "Thai Massagem",
    descricao: "Mobilidade e liberação para quem treina.",
    preco: "R$ 189,00 • 60 min",
    mensagem: "Olá! Quero agendar: Thai Massagem (60 min).",
    imagem: "/pacote-assets/imagens/servico-thai.jpg",
    alt: "Thai massagem com alongamentos e mobilidade",
    variante: "relaxante",
  },
];

export const SERVICES_ALIVIO = [
  {
    titulo: "Liberação Miofascial",
    descricao: "Pressão controlada contra tensões e rigidez.",
    preco: "R$ 150,00 • 60 min",
    mensagem: "Olá! Quero agendar: Liberação Miofascial (60 min).",
    imagem: "/pacote-assets/imagens/servico-liberacao.jpg",
    alt: "Liberação miofascial com pressão controlada",
    variante: "alivio",
  },
  {
    titulo: "Seitai Quiropraxia",
    descricao: "Reequilíbrio e alinhamento, técnica japonesa.",
    preco: "R$ 190,00 • 60 min",
    mensagem: "Olá! Quero agendar: Seitai Quiropraxia (60 min).",
    imagem: "/pacote-assets/imagens/servico-quiropraxia.jpg",
    alt: "Seitai quiropraxia, técnica japonesa de alinhamento",
    variante: "alivio",
  },
  {
    titulo: "Ventosaterapia",
    descricao: "Circulação local e alívio de tensões.",
    preco: "R$ 80,00 • 40 min",
    mensagem: "Olá! Quero agendar: Ventosaterapia (40 min).",
    imagem: "/pacote-assets/imagens/servico-ventosaterapia.jpg",
    alt: "Ventosaterapia com copos nas costas",
    variante: "alivio",
  },
];

export const SERVICES_HEAD_SPA = [
  {
    titulo: "Head Spa Coreano",
    descricao: "Couro cabeludo, rosto, pescoço e ombros.",
    preco: "R$ 170,00 • 60 min",
    mensagem: "Olá! Quero agendar: Head Spa Coreano (60 min).",
    imagem: "/pacote-assets/imagens/servico-head-spa.jpg",
    alt: "Ritual de Head Spa coreano com água e massagem capilar",
    variante: "head-spa",
  },
  {
    titulo: "Head Max",
    descricao: "Ritual capilar + relaxante no corpo todo.",
    preco: "R$ 190,00 • 60 min",
    mensagem: "Olá! Quero agendar: Head Max (60 min).",
    imagem: "/pacote-assets/imagens/servico-head-max.jpg",
    alt: "Head Max, ritual capilar com massagem no corpo todo",
    variante: "head-spa",
  },
];

export const STEPS = [
  { numero: "1", titulo: "Chame no WhatsApp", desc: "Escolha o serviço e o melhor horário." },
  { numero: "2", titulo: "Chegue e desacelere", desc: "Av. Dom Severino, 3116-A, Horto." },
  { numero: "3", titulo: "Saia renovado", desc: "Atendimento reservado, sem exposição." },
];

export const FAQ_ITEMS = [
  {
    id: 1,
    pergunta: "Precisa agendar antes?",
    resposta:
      "O atendimento é com hora marcada, para garantir seu horário e a discrição da sessão. Chame no WhatsApp e escolha o melhor momento para você.",
  },
  {
    id: 2,
    pergunta: "Quais as formas de pagamento?",
    resposta:
      "Confirme as formas de pagamento aceitas ao agendar pelo WhatsApp — assim você já chega sabendo exatamente como funciona.",
  },
  {
    id: 3,
    pergunta: "Atende a domicílio?",
    resposta:
      "O atendimento é no espaço do Horto, em Teresina, e também em Timon. Para saber os dias e horários em cada cidade, pergunte pelo WhatsApp.",
  },
];

export const JSON_LD_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Marcone Montini — Massoterapia",
  description:
    "Recuperação muscular, relaxamento e performance. Massagem relaxante, ventosaterapia, liberação miofascial, quiropraxia e Head Spa em Teresina.",
  slogan: "Desacelere. Seu corpo merece.",
  telephone: "+55-86-98185-0719",
  priceRange: "R$ 80–R$ 240",
  currenciesAccepted: "BRL",
  image: "/pacote-assets/imagens/og-image.jpg",
  logo: "/pacote-assets/logo/logo-monograma-fundo-grafite.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Dom Severino, 3116-A",
    addressLocality: "Teresina",
    addressRegion: "PI",
    postalCode: "64055-305",
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Teresina" },
    { "@type": "City", name: "Timon" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  sameAs: ["https://www.instagram.com/marconemontini/"],
  hasMap: "https://share.google/3mV7Q8SVcot6wqtrN",
  makesOffer: [...SERVICES_RELAX, ...SERVICES_ALIVIO, ...SERVICES_HEAD_SPA].map((s) => ({
    "@type": "Offer",
    price: s.preco.match(/[\d.,]+/)[0].replace(",", "."),
    priceCurrency: "BRL",
    itemOffered: { "@type": "Service", name: s.titulo },
  })),
};

export const JSON_LD_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.pergunta,
    acceptedAnswer: { "@type": "Answer", text: item.resposta },
  })),
};