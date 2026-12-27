// Conteúdo institucional estático (fallback) — o dinâmico vem da API
// em src/lib/api.js. Nada de preço/serviço duplicado aqui.
export const SITE_URL = "https://marconemontini.com.br";

export const PROFISSIONAL_FALLBACK = {
  nome_profissional: "Marcone Montini",
  foto_url: "/pacotes-assets/imagens/marcone-montini.jpg",
  biografia:
    "Massoterapeuta em Teresina. Recuperação muscular, relaxamento e performance — com técnica, força e cuidado.",
  instagram_arroba: "@marconemontini",
  instagram_url: "https://www.instagram.com/marconemontini/",
  whatsapp_contato: "(86) 98185-0719",
  whatsapp_link: "https://wa.me/5586981850719",
  endereco: "Av. Dom Severino, 3116-A, Horto, Teresina/PI",
  google_maps_url: "https://maps.app.goo.gl/crLoSpUKYKzqWb7W6",
};

// Subtítulos editoriais por categoria (a lista de categorias vem da API)
export const SUBTITULOS_CATEGORIA = {
  relaxantes: "Preço e duração na frente, sem surpresa.",
  "alivio-de-tensoes": "Força com técnica, para o corpo voltar a se mover bem.",
  "head-spa-terapeutico": "Uma pausa para a cabeça — e para o corpo inteiro.",
  "terapias-quentes": "Experiências sensoriais, com discrição e respeito.",
};

export const STEPS = [
  { numero: "1", titulo: "Agende online", desc: "Escolha o serviço, o dia e o horário no sistema de agendamento." },
  { numero: "2", titulo: "Chegue e desacelere", desc: "Atendimento reservado, no seu horário, sem exposição." },
  { numero: "3", titulo: "Saia renovado", desc: "Corpo leve, mente silenciosa. Desacelere: seu corpo merece." },
];

export const FAQ_ITEMS = [
  {
    id: 1,
    pergunta: "Precisa agendar antes?",
    resposta:
      "Sim. O atendimento é com hora marcada, para garantir seu horário e a discrição da sessão. Agende online pelo sistema, escolhendo serviço, dia e horário.",
  },
  {
    id: 2,
    pergunta: "Como funciona o pagamento do agendamento?",
    resposta:
      "Ao agendar online, você garante o horário com um sinal via Pix, com o valor mostrado na tela antes de confirmar. O restante é acertado presencialmente no atendimento.",
  },
  {
    id: 3,
    pergunta: "Posso reagendar ou cancelar?",
    resposta:
      "Sim, pelo próprio sistema de agendamento, dentro dos prazos informados na confirmação. Se precisar de ajuda, fale pelo WhatsApp de contato.",
  },
];

export const JSON_LD_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.pergunta,
    acceptedAnswer: { "@type": "Answer", text: item.resposta },
  })),
};
