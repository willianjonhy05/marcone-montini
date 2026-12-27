export default function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="rodape">
      <div className="container rodape-grade">
        <img
          className="rodape-logo"
          src="/pacote-assets/logo/logo-assinatura-transparente.png"
          alt="Marcone Montini — Massoterapia, Teresina – Timon. Desacelere. Seu corpo merece."
          width={1800}
          height={460}
          loading="lazy"
        />
        <nav className="rodape-links" aria-label="Contato">
          <a
            href="https://www.instagram.com/marconemontini/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @marconemontini
          </a>
          <a
            href="https://wa.me/5586981850719"
            target="_blank"
            rel="noopener noreferrer"
          >
            (86) 98185-0719
          </a>
          <span>Av. Dom Severino, 3116-A, Horto — Teresina-PI</span>
        </nav>
        <p className="rodape-credito">
          © {anoAtual} Marcone Montini. Todos os direitos reservados.
        </p>
        <p className="rodape-desenvolvimento">
          Desenvolvido por{" "}
          <a
            href="https://primeiraclasse.dev.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            Primeira Classe Desenvolvimento de Sistemas
          </a>
        </p>
      </div>
    </footer>
  );
}