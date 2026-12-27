export default function Footer({ profissional }) {
  const anoAtual = new Date().getFullYear();
  const nome = profissional.nome_profissional || "Marcone Montini";
  return (
    <footer className="rodape">
      <div className="container rodape-grade">
        <img
          className="rodape-logo"
          src="/pacotes-assets/logo/logo-assinatura-transparente.png"
          alt={`${nome} — Massoterapia. Desacelere. Seu corpo merece.`}
          width={1800}
          height={460}
          loading="lazy"
        />
        <nav className="rodape-links" aria-label="Contato">
          {profissional.instagram_url && (
            <a href={profissional.instagram_url} target="_blank" rel="noopener noreferrer">
              {profissional.instagram_arroba}
            </a>
          )}
          {profissional.whatsapp_link && (
            <a href={profissional.whatsapp_link} target="_blank" rel="noopener noreferrer">
              {profissional.whatsapp_contato}
            </a>
          )}
          {profissional.endereco && <span>{profissional.endereco}</span>}
        </nav>
        <p className="rodape-credito">© {anoAtual} {nome}. Todos os direitos reservados.</p>
        <p className="rodape-desenvolvimento">
          Desenvolvido por{" "}
          <a href="https://primeiraclasse.dev.br" target="_blank" rel="noopener noreferrer">
            Primeira Classe Desenvolvimento de Sistemas
          </a>
        </p>
      </div>
    </footer>
  );
}
