import { buildWhatsAppUrl } from "@/data/siteData";

export default function ServiceSection({
  id,
  tituloId,
  titulo,
  subtitulo,
  servicos,
  doisColunas = false,
  mostrarCatalogo = false,
}) {
  return (
    <section className="secao servicos" id={id} aria-labelledby={tituloId}>
      <div className="container">
        <p className="rotulo revela">Serviços</p>
        <h2 className="titulo-secao revela" id={tituloId}>
          {titulo}
        </h2>
        <p className="secao-apoio revela">{subtitulo}</p>

        <div className={`cards${doisColunas ? " cards--dois" : ""}`}>
          {servicos.map((servico) => (
            <article className={`card card--${servico.variante} revela`} key={servico.titulo}>
              <img src={servico.imagem} alt={servico.alt} loading="lazy" />
              <div className="card-corpo">
                <h3>{servico.titulo}</h3>
                <p>{servico.descricao}</p>
                <div className="card-rodape">
                  <span className="selo">{servico.preco}</span>
                  <a
                    className="card-agendar"
                    href={buildWhatsAppUrl(servico.mensagem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Agendar ${servico.titulo} pelo WhatsApp`}
                  >
                    Agendar <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {mostrarCatalogo && (
          <div className="catalogo-completo revela">
            <p>Catálogo completo e demais terapias:</p>
            <a
              href={buildWhatsAppUrl("Olá! Quero conhecer o catálogo completo.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consulte pelo WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}