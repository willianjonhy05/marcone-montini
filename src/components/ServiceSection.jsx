import Image from "next/image";
import { AGENDAMENTO_URL, formatarDuracao, formatarPreco } from "@/lib/api";

const VARIANTES = {
  relaxantes: "relaxante",
  "alivio-de-tensoes": "alivio",
  "head-spa-terapeutico": "head-spa",
  "terapias-quentes": "relaxante",
};

export default function ServiceSection({ id, tituloId, titulo, subtitulo, categoriaSlug, servicos }) {
  const variante = VARIANTES[categoriaSlug] || "relaxante";
  return (
    <section className="secao servicos" id={id} aria-labelledby={tituloId}>
      <div className="container">
        <p className="rotulo revela">Serviços</p>
        <h2 className="titulo-secao revela" id={tituloId}>{titulo}</h2>
        {subtitulo && <p className="secao-apoio revela">{subtitulo}</p>}
        <div className="cards">
          {servicos.map((servico) => (
            <article className={`card card--${variante} revela`} key={servico.id ?? servico.slug}>
              {servico.imagem_url ? (
                <Image
                  src={servico.imagem_url}
                  alt={`${servico.nome} — massoterapia no espaço Marcone Montini, Teresina`}
                  width={800}
                  height={600}
                  sizes="(max-width: 719px) calc(100vw - 2rem), (max-width: 1023px) 45vw, 365px"
                />
              ) : (
                <div className="card-sem-imagem" aria-hidden="true">
                  <img src="/pacotes-assets/logo/logo-monograma-transparente.png" alt="" width={72} height={72} />
                </div>
              )}
              <div className="card-corpo">
                <h3>{servico.nome}</h3>
                <p>{servico.descricao}</p>
                <div className="card-rodape">
                  <span className="selo">
                    {formatarPreco(servico.preco)}
                    {formatarDuracao(servico.duracao_minutos) && ` • ${formatarDuracao(servico.duracao_minutos)}`}
                  </span>
                  <a className="card-agendar" href={AGENDAMENTO_URL} aria-label={`Agendar ${servico.nome}`}>
                    Agendar <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
