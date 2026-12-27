export default function Footer({ profissional }) {
  const nome = profissional.nome_profissional || "Marcone Montini";
  const endereco =
    profissional.endereco || "Av. Dom Severino, 3116-A, Horto, Teresina/PI";

  return (
    <footer className="rodape">
      <svg
        className="onda"
        viewBox="0 0 560 56"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
        stroke="#c6a15b"
        strokeWidth="1.4"
      >
        <path
          fill="none"
          d="M0 34 C 90 10, 180 52, 280 30 S 470 8, 560 32"
        />
        <path
          fill="none"
          d="M0 42 C 90 20, 180 58, 280 38 S 470 18, 560 40"
        />
        <path
          fill="none"
          d="M0 26 C 90 4, 180 44, 280 22 S 470 0, 560 24"
        />
      </svg>
      <p className="assinatura">Desacelere. Seu corpo merece.</p>
      <p>
        {nome} · {endereco}
      </p>
      <p>
        <a href="https://agendamentos.marconemontini.com.br/privacidade/">
          Política de Privacidade
        </a>{" "}
        ·{" "}
        <a href="https://agendamentos.marconemontini.com.br/termos/">
          Termos de Uso
        </a>
      </p>
      <p>
        Desenvolvido por{" "}
        <a href="https://primeiraclasse.dev.br" rel="noopener">
          Primeira Classe Desenvolvimento de Sistemas
        </a>
      </p>
    </footer>
  );
}