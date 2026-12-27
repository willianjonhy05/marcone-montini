import { AGENDAMENTO_URL } from "@/lib/api";

export default function Location({ profissional }) {
  const endereco = profissional.endereco || "";
  return (
    <section className="secao onde" id="onde" aria-labelledby="titulo-onde">
      <div className="container">
        <p className="rotulo revela">Localização</p>
        <h2 className="titulo-secao revela" id="titulo-onde">Onde fica</h2>
        <div className="onde-grade">
          <div className="onde-info revela">
            <p className="onde-endereco">{endereco}</p>
            <p className="onde-horarios">Atendimento com hora marcada, pelo sistema de agendamento.</p>
            <div className="onde-botoes">
              <a className="botao" href={AGENDAMENTO_URL}>Agendar horário</a>
              {profissional.google_maps_url && (
                <a className="botao botao--contorno" href={profissional.google_maps_url} target="_blank" rel="noopener noreferrer">
                  Como chegar
                </a>
              )}
              {profissional.whatsapp_link && (
                <a className="botao botao--contorno" href={profissional.whatsapp_link} target="_blank" rel="noopener noreferrer">
                  WhatsApp {profissional.whatsapp_contato || ""}
                </a>
              )}
            </div>
          </div>
          <div className="onde-mapa revela">
            <iframe
              title={`Mapa — ${profissional.nome_profissional || "Marcone Montini"}, ${endereco}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(endereco)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
