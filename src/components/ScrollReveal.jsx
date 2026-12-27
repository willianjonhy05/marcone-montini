"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atrasos = [0, 50, 90, 120, 150, 180, 210, 240];

    const revelaveis = Array.from(
      document.querySelectorAll(".revela, .revela-imagem")
    );

    if ("IntersectionObserver" in window && !movimentoReduzido.matches) {
      const grupos = new Map();
      revelaveis
        .filter((el) => el.classList.contains("revela"))
        .forEach((el) => {
          const pai = el.parentElement;
          if (!grupos.has(pai)) grupos.set(pai, []);
          grupos.get(pai).push(el);
        });

      grupos.forEach((grupo) => {
        grupo.forEach((el, i) => {
          el.style.setProperty(
            "--atraso",
            `${atrasos[Math.min(i, atrasos.length - 1)]}ms`
          );
        });
      });

      const observador = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
              entrada.target.classList.add("visivel");
              observador.unobserve(entrada.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );

      revelaveis.forEach((el) => observador.observe(el));

      return () => observador.disconnect();
    } else {
      revelaveis.forEach((el) => el.classList.add("visivel"));
    }
  }, []);

  return null;
}