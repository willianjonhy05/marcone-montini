"use client";

import { useRef, useState } from "react";
import { FAQ_ITEMS } from "@/data/siteData";

function FaqItem({ item }) {
  const [aberto, setAberto] = useState(false);
  const painelRef = useRef(null);

  const toggle = () => {
    const painel = painelRef.current;
    const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const proximoEstado = !aberto;
    setAberto(proximoEstado);

    if (!painel || movimentoReduzido || !painel.animate) {
      if (painel) painel.hidden = !proximoEstado;
      return;
    }

    const alturaAtual = painel.hidden ? 0 : painel.getBoundingClientRect().height;
    painel.getAnimations().forEach((anim) => anim.cancel());
    painel.hidden = false;
    const alturaFinal = proximoEstado ? painel.scrollHeight : 0;

    const animacao = painel.animate(
      [
        { height: `${alturaAtual}px`, opacity: proximoEstado ? 0 : 1 },
        { height: `${alturaFinal}px`, opacity: proximoEstado ? 1 : 0 },
      ],
      {
        duration: proximoEstado ? 300 : 220,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "forwards",
      }
    );

    animacao.onfinish = () => {
      painel.hidden = !proximoEstado;
      animacao.cancel();
    };
  };

  return (
    <div className="faq-item revela">
      <h3>
        <button
          className="faq-pergunta"
          aria-expanded={aberto}
          aria-controls={`faq-resposta-${item.id}`}
          id={`faq-pergunta-${item.id}`}
          onClick={toggle}
        >
          {item.pergunta}
          <span className="faq-icone" aria-hidden="true"></span>
        </button>
      </h3>
      <div
        ref={painelRef}
        className="faq-resposta"
        id={`faq-resposta-${item.id}`}
        role="region"
        aria-labelledby={`faq-pergunta-${item.id}`}
        hidden
      >
        <p>{item.resposta}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="secao faq" aria-labelledby="titulo-faq">
      <div className="container">
        <p className="rotulo revela">Dúvidas</p>
        <h2 className="titulo-secao revela" id="titulo-faq">
          Perguntas frequentes
        </h2>
        <div className="faq-lista">
          {FAQ_ITEMS.map((item) => (
            <FaqItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}