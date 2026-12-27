import { buildWhatsAppUrl } from "@/data/siteData";

export default function Location() {
  return (
    <section className="secao onde" id="onde" aria-labelledby="titulo-onde">
      <div className="container">
        <p className="rotulo revela">Localização</p>
        <h2 className="titulo-secao revela" id="titulo-onde">
          Onde e quando
        </h2>
        <div className="onde-grade">
          <div className="onde-info revela">
            <p className="onde-endereco">
              Av. Dom Severino, 3116-A — Horto
              <br />
              Teresina-PI, 64055-305
            </p>
            <p className="onde-horarios">
              Segunda a sábado, 8h–19h
              <br />
              Domingo, 9h–14h
            </p>
            <div className="onde-botoes">
              <a
                className="botao botao--contorno"
                href="https://share.google/3mV7Q8SVcot6wqtrN"
                target="_blank"
                rel="noopener noreferrer"
              >
                Como chegar
              </a>
              <a
                className="botao"
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="onde-mapa revela">
            <iframe
              title="Mapa — Marcone Montini, Av. Dom Severino, 3116-A, Horto, Teresina"
              src="https://www.google.com/maps?q=Av.+Dom+Severino,+3116-A,+Horto,+Teresina+-+PI,+64055-305&output=embed"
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