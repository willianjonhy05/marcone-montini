import { buildWhatsAppUrl } from "@/data/siteData";

export default function FinalCTA() {
  return (
    <section className="chamada-final" aria-label="Agende seu horário">
      <svg className="onda onda--final" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,70 C120,30 240,110 360,70 C460,38 540,90 600,60" />
        <path d="M0,84 C120,44 240,124 360,84 C460,52 540,104 600,74" />
        <path d="M0,98 C120,58 240,138 360,98 C460,66 540,118 600,88" />
      </svg>
      <div className="container">
        <h2 className="revela">
          Seu corpo já pediu.
          <br />
          <em>Agora é só agendar.</em>
        </h2>
        <a
          className="botao botao--grande revela"
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Agendar pelo WhatsApp
        </a>
      </div>
    </section>
  );
}